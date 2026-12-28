import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-3.5-flash-lite';
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_PLANT_PARTS = new Set([
  'leaf',
  'stem',
  'root',
  'fruit',
  'flower',
  'trunk_bark',
  'whole_plant',
]);
const ALLOWED_REGIONS = new Set(['north', 'central', 'south']);
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;
const MAX_IMAGES_PER_REQUEST = 4;

const REGION_DESCRIPTIONS = {
  north: 'Northern Vietnam (Red River Delta & Midlands — cool winter, humid spring drizzle)',
  central: 'Central Vietnam & Central Highlands (distinct rainy/dry seasons, cool highland nights)',
  south: 'Southern Vietnam & Mekong Delta (warm humid year-round, rainy May–November)',
};

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const DIAGNOSIS_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    isPlantImage: {
      type: 'boolean',
      description: 'True only if at least one uploaded image clearly depicts a real plant organ.',
    },
    plantSpecies: {
      type: 'string',
      description: 'Common name in the target language plus botanical Latin name if identifiable.',
    },
    detectedPart: {
      type: 'string',
      enum: ['leaf', 'stem', 'root', 'fruit', 'flower', 'trunk_bark', 'whole_plant'],
      description: 'Primary plant organ visible.',
    },
    affectedParts: {
      type: 'array',
      items: {
        type: 'string',
        enum: ['leaf', 'stem', 'root', 'fruit', 'flower', 'trunk_bark', 'whole_plant'],
      },
      description: 'All plant organs showing visible symptoms across the uploaded images.',
    },
    status: {
      type: 'string',
      enum: ['healthy', 'diseased', 'uncertain'],
      description: 'Use "uncertain" if non-plant, blurry, poorly lit, or visually ambiguous.',
    },
    evidenceStatus: {
      type: 'string',
      enum: ['established_visual_match', 'preliminary_screening', 'insufficient_evidence'],
      description: 'Confidence tier distinguishing clear classic symptom patterns from preliminary guesses.',
    },
    diseaseName: {
      type: 'string',
      description: 'Predicted disease name in target language (include English/Vietnamese alias in parentheses when helpful).',
    },
    scientificName: {
      type: 'string',
      description: 'Latin pathogen name if diseased and established, otherwise empty string.',
    },
    confidenceScore: {
      type: 'integer',
      description: 'Honest calibrated confidence estimate 0-100 based strictly on visual evidence.',
    },
    severity: {
      type: 'string',
      enum: ['none', 'low', 'moderate', 'high', 'critical', 'unknown'],
      description: 'Estimated visual severity; "none" when healthy, "unknown" when uncertain.',
    },
    summary: {
      type: 'string',
      description: 'Concise 2-3 sentence explanation in target language separating visual screening from lab confirmation.',
    },
    visibleSymptoms: {
      type: 'array',
      items: { type: 'string' },
      description: 'Observable traits visible directly in the uploaded photos.',
    },
    possibleCauses: {
      type: 'array',
      items: { type: 'string' },
      description: 'Likely biotic or abiotic causes and contributing environmental conditions.',
    },
    developmentAndTransmission: {
      type: 'string',
      description: 'How the suspected condition develops and spreads across tissues/plants in tropical climates.',
    },
    treatments: {
      type: 'array',
      items: { type: 'string' },
      description: 'Practical IPM-first treatment steps appropriate for Vietnamese farming/gardening conditions.',
    },
    prevention: {
      type: 'array',
      items: { type: 'string' },
      description: 'Long-term sanitation, irrigation, spacing, rotation, and resistant-cultivar strategies.',
    },
    additionalCare: {
      type: 'array',
      items: { type: 'string' },
      description: 'Extra care notes covering watering, fertilization balance, pruning, and follow-up monitoring.',
    },
    alternativeDiagnoses: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          scientificName: { type: 'string' },
          likelihood: { type: 'string', enum: ['moderate', 'low'] },
          rationale: { type: 'string' },
        },
        required: ['name', 'scientificName', 'likelihood', 'rationale'],
      },
      description: '1 to 3 plausible differential diagnoses with overlapping symptoms when relevant.',
    },
    references: {
      type: 'array',
      items: { type: 'string' },
      description: 'Authoritative sources prioritizing PPRI, PPD Vietnam, FAO, CABI PlantwisePlus, and peer-reviewed studies.',
    },
    imageQualityNote: {
      type: 'string',
      description: 'Assessment of focus, lighting, angle coverage, and whether more photos help.',
    },
    retakeSuggestions: {
      type: 'array',
      items: { type: 'string' },
      description: 'Actionable photo retake instructions when uncertain or borderline.',
    },
  },
  required: [
    'isPlantImage',
    'plantSpecies',
    'detectedPart',
    'affectedParts',
    'status',
    'evidenceStatus',
    'diseaseName',
    'scientificName',
    'confidenceScore',
    'severity',
    'summary',
    'visibleSymptoms',
    'possibleCauses',
    'developmentAndTransmission',
    'treatments',
    'prevention',
    'additionalCare',
    'alternativeDiagnoses',
    'references',
    'imageQualityNote',
    'retakeSuggestions',
  ],
};

function buildSystemInstruction(language: 'vi' | 'en'): string {
  const outputLang = language === 'vi' ? 'Vietnamese (Tiếng Việt)' : 'English';
  return `You are PlantCare AI, a conservative, evidence-based plant pathology screening assistant adapted for Vietnam's tropical and subtropical crops (rice, coffee, black pepper, rubber, durian, dragon fruit, mango, banana, citrus, longan, lychee, coconut, cassava, sweet potato, corn, tomato, chili, cucumber, eggplant, cabbage, lettuce, watermelon, pumpkin, and garden plants).

OUTPUT LANGUAGE: Write ALL natural-language text fields exclusively in ${outputLang}. Include Latin scientific pathogen names when established. When naming a disease in Vietnamese, you may add the concise English name in parentheses for cross-reference.

STRICT RULES:
1. Analyze ONLY visual traits actually present in the uploaded image(s). Never invent symptoms or inflated confidence scores.
2. NEVER infer a disease solely from geographic region, province, or weather notes. Use regional/weather info ONLY to contextualize prevention and environmental risk factors after evaluating the photos.
3. If multiple images are provided, synthesize observations across all angles (e.g., upper leaf, underside, stem/bark, fruit, root).
4. If the images are NOT plants, blurry, over/under-exposed, occluded, or too ambiguous for reliable visual screening:
   - Set "status" to "uncertain", "evidenceStatus" to "insufficient_evidence", "severity" to "unknown", and "confidenceScore" realistically below 50.
   - Populate "retakeSuggestions" with concrete framing/lighting instructions.
5. Whenever symptoms overlap with look-alike diseases (e.g., algal spot vs leaf blight vs anthracnose on durian, early blight vs Septoria on tomato, HLB vs micronutrient chlorosis on citrus), list 1–3 items in "alternativeDiagnoses" so the grower does not mistake a visual prediction for a confirmed diagnosis.
6. Frame outputs as preliminary visual screening — never confirmed lab diagnoses. For Vietnam agricultural recommendations, prioritize IPM cultural controls and reference Vietnam's Plant Protection Research Institute (Viện BVTV / PPRI), Plant Protection Department (Cục BVTV / PPD), FAO, CABI PlantwisePlus, and peer-reviewed research. Do not prescribe unsafe pesticide dosages.
7. Never mix pathogen scientific names across different diseases (for example, algal leaf spot on durian is Cephaleuros virescens; leaf blight is Rhizoctonia solani / Lasiodiplodia spp.; rice blast is Pyricularia oryzae / Magnaporthe oryzae; dragon fruit brown spot is Neoscytalidium dimidiatum). Leave scientificName empty if uncertain.
8. Keep lists concise and scannable (3–6 clear items per array, max 3 alternative diagnoses, max 10 references).`;
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '28mb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    model: MODEL_NAME,
    configured: Boolean(process.env.GEMINI_API_KEY),
    maxImages: MAX_IMAGES_PER_REQUEST,
    supportedLanguages: ['vi', 'en'],
  });
});

interface IncomingImageItem {
  imageBase64: string;
  mimeType: string;
}

function validateAndCleanImage(raw: unknown, mime: unknown): { data: string; mimeType: string } | { error: string; status: number } {
  const mimeType = typeof mime === 'string' ? mime.trim().toLowerCase() : '';
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    return { error: 'Unsupported image format. Please upload JPEG, PNG, or WebP images.', status: 400 };
  }
  const rawStr = typeof raw === 'string' ? raw.trim() : '';
  const cleanBase64 = (rawStr.includes(',') ? rawStr.split(',')[1] : rawStr).replace(/\s+/g, '');
  if (!cleanBase64 || cleanBase64.length < 100 || !/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
    return { error: 'Uploaded image data is missing or corrupted.', status: 400 };
  }
  const estimatedBytes = Math.floor((cleanBase64.length * 3) / 4);
  if (estimatedBytes > MAX_IMAGE_BYTES) {
    return { error: 'Each image must be 6 MB or smaller.', status: 413 };
  }
  return { data: cleanBase64, mimeType };
}

app.post('/api/diagnose', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'The AI diagnosis service is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }

    const language: 'vi' | 'en' = body.language === 'en' ? 'en' : 'vi';
    const plantPart =
      typeof body.plantPart === 'string' && ALLOWED_PLANT_PARTS.has(body.plantPart)
        ? body.plantPart
        : 'leaf';
    const region =
      typeof body.region === 'string' && ALLOWED_REGIONS.has(body.region)
        ? (body.region as 'north' | 'central' | 'south')
        : '';
    const province =
      typeof body.province === 'string' ? body.province.trim().slice(0, 80) : '';
    const weatherNote =
      typeof body.weatherNote === 'string' ? body.weatherNote.trim().slice(0, 260) : '';
    const userContext =
      typeof body.userNotes === 'string' ? body.userNotes.trim().slice(0, 500) : '';

    // Support both legacy single image and multi-image arrays (max 4)
    const rawItems: IncomingImageItem[] = [];
    if (Array.isArray(body.images) && body.images.length > 0) {
      if (body.images.length > MAX_IMAGES_PER_REQUEST) {
        res.status(400).json({
          error:
            language === 'vi'
              ? `Chỉ hỗ trợ tối đa ${MAX_IMAGES_PER_REQUEST} ảnh trong mỗi lần phân tích.`
              : `A maximum of ${MAX_IMAGES_PER_REQUEST} images is supported per analysis.`,
        });
        return;
      }
      for (const item of body.images) {
        if (item && typeof item === 'object') {
          rawItems.push({ imageBase64: item.imageBase64, mimeType: item.mimeType });
        }
      }
    } else if (body.imageBase64) {
      rawItems.push({ imageBase64: body.imageBase64, mimeType: body.mimeType });
    }

    if (rawItems.length === 0) {
      res.status(400).json({
        error:
          language === 'vi'
            ? 'Vui lòng gửi ít nhất một hình ảnh cây trồng.'
            : 'Please provide at least one plant photograph.',
      });
      return;
    }

    const cleanedImages: { type: 'image'; mime_type: string; data: string }[] = [];
    for (const item of rawItems) {
      const result = validateAndCleanImage(item.imageBase64, item.mimeType);
      if ('error' in result) {
        res.status(result.status).json({ error: result.error });
        return;
      }
      cleanedImages.push({
        type: 'image',
        mime_type: result.mimeType,
        data: result.data,
      });
    }

    const contextLines = [
      `Analyze these ${cleanedImages.length} plant specimen photograph(s) for visible signs of disease, pest damage, physiological stress, or healthy growth.`,
      `Primary user-selected plant part: ${plantPart.replace('_', ' ')}.`,
      region
        ? `Optional Vietnam region context (DO NOT diagnose from geography alone): ${REGION_DESCRIPTIONS[region]}${province ? ` — Province: ${province}` : ''}.`
        : 'No Vietnam region selected.',
      weatherNote
        ? `Optional grower weather/humidity note (context only): ${weatherNote}`
        : 'No weather note provided.',
      userContext ? `Additional grower notes: ${userContext}` : 'No additional grower notes.',
      `Write all text fields in ${language === 'vi' ? 'Vietnamese (Tiếng Việt)' : 'English'}. Strictly follow the JSON schema and be honest about uncertainty.`,
    ];

    const timeoutPromise = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('UPSTREAM_TIMEOUT')), 40000);
    });

    const interaction = await Promise.race([
      ai.interactions.create({
        model: MODEL_NAME,
        input: [
          ...cleanedImages,
          {
            type: 'text',
            text: contextLines.join('\n'),
          },
        ],
        system_instruction: buildSystemInstruction(language),
        generation_config: {
          thinking_level: 'medium',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: DIAGNOSIS_RESPONSE_SCHEMA,
        },
        store: false,
      }),
      timeoutPromise,
    ]);

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error:
          language === 'vi'
            ? 'Mô hình trả về kết quả trống. Vui lòng thử lại với ảnh rõ nét hơn.'
            : 'The diagnosis model returned an empty response. Please try again with clearer images.',
      });
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      res.status(502).json({
        error:
          language === 'vi'
            ? 'Không thể đọc dữ liệu phân tích. Vui lòng thử quét lại.'
            : 'Unable to parse the structured diagnosis output. Please retry the scan.',
      });
      return;
    }

    const clampedConfidence = Math.max(0, Math.min(100, Math.round(Number(parsed.confidenceScore) || 0)));
    const safeList = (val: unknown, max: number): string[] =>
      Array.isArray(val)
        ? val
            .filter((item: unknown): item is string => typeof item === 'string' && item.trim().length > 0)
            .slice(0, max)
            .map((item: string) => item.trim().slice(0, 320))
        : [];

    const normalizedStatus =
      !parsed.isPlantImage || clampedConfidence < 50
        ? 'uncertain'
        : parsed.status === 'healthy' || parsed.status === 'diseased' || parsed.status === 'uncertain'
          ? parsed.status
          : 'uncertain';

    const confidenceLabel =
      clampedConfidence >= 75 ? 'high' : clampedConfidence >= 50 ? 'moderate' : 'low';

    const normalizedSeverity =
      normalizedStatus === 'healthy'
        ? 'none'
        : normalizedStatus === 'uncertain'
          ? 'unknown'
          : ['none', 'low', 'moderate', 'high', 'critical', 'unknown'].includes(parsed.severity)
            ? parsed.severity
            : 'unknown';

    const normalizedEvidenceStatus =
      normalizedStatus === 'uncertain'
        ? 'insufficient_evidence'
        : ['established_visual_match', 'preliminary_screening', 'insufficient_evidence'].includes(
              parsed.evidenceStatus,
            )
          ? parsed.evidenceStatus
          : clampedConfidence >= 75
            ? 'established_visual_match'
            : 'preliminary_screening';

    const affectedParts = Array.isArray(parsed.affectedParts)
      ? Array.from(
          new Set(
            parsed.affectedParts.filter(
              (p: unknown): p is string => typeof p === 'string' && ALLOWED_PLANT_PARTS.has(p),
            ),
          ),
        ).slice(0, 5)
      : [ALLOWED_PLANT_PARTS.has(parsed.detectedPart) ? parsed.detectedPart : plantPart];

    const alternativeDiagnoses = Array.isArray(parsed.alternativeDiagnoses)
      ? parsed.alternativeDiagnoses
          .filter(
            (d: unknown): d is { name: string; scientificName?: string; likelihood?: string; rationale?: string } =>
              Boolean(d && typeof d === 'object' && typeof (d as { name?: unknown }).name === 'string'),
          )
          .slice(0, 3)
          .map((d: { name: string; scientificName?: string; likelihood?: string; rationale?: string }) => ({
            name: d.name.trim().slice(0, 140),
            scientificName: typeof d.scientificName === 'string' ? d.scientificName.trim().slice(0, 140) : '',
            likelihood: d.likelihood === 'moderate' ? 'moderate' : 'low',
            rationale: typeof d.rationale === 'string' ? d.rationale.trim().slice(0, 260) : '',
          }))
      : [];

    const fallbackDiseaseName =
      normalizedStatus === 'uncertain'
        ? language === 'vi'
          ? 'Chưa rõ — Cần thêm ảnh sắc nét hơn'
          : 'Unclear — Additional Images Needed'
        : normalizedStatus === 'healthy'
          ? language === 'vi'
            ? 'Không phát hiện dấu hiệu bệnh rõ rệt'
            : 'No Visible Disease Detected'
          : language === 'vi'
            ? 'Dấu hiệu căng thẳng hoặc nghi bệnh'
            : 'Potential Abiotic or Biotic Stress';

    res.json({
      isPlantImage: Boolean(parsed.isPlantImage),
      plantSpecies:
        typeof parsed.plantSpecies === 'string' && parsed.plantSpecies.trim()
          ? parsed.plantSpecies.trim().slice(0, 160)
          : language === 'vi'
            ? 'Chưa xác định được loài cây'
            : 'Unidentified plant specimen',
      plantPart: ALLOWED_PLANT_PARTS.has(parsed.detectedPart) ? parsed.detectedPart : plantPart,
      affectedParts: affectedParts.length > 0 ? affectedParts : [plantPart],
      status: normalizedStatus,
      evidenceStatus: normalizedEvidenceStatus,
      diseaseName:
        normalizedStatus === 'uncertain'
          ? fallbackDiseaseName
          : typeof parsed.diseaseName === 'string' && parsed.diseaseName.trim()
            ? parsed.diseaseName.trim().slice(0, 180)
            : fallbackDiseaseName,
      scientificName:
        normalizedStatus === 'diseased' && typeof parsed.scientificName === 'string'
          ? parsed.scientificName.trim().slice(0, 180)
          : '',
      confidenceScore: clampedConfidence,
      confidenceLabel,
      severity: normalizedSeverity,
      summary:
        typeof parsed.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim().slice(0, 1200)
          : language === 'vi'
            ? 'Chưa thể kết luận chắc chắn từ hình ảnh này.'
            : 'Visual screening could not determine a definitive condition from these images alone.',
      visibleSymptoms: safeList(parsed.visibleSymptoms, 12),
      possibleCauses: safeList(parsed.possibleCauses, 12),
      developmentAndTransmission:
        typeof parsed.developmentAndTransmission === 'string'
          ? parsed.developmentAndTransmission.trim().slice(0, 600)
          : '',
      treatments: safeList(parsed.treatments, 12),
      prevention: safeList(parsed.prevention, 12),
      additionalCare: safeList(parsed.additionalCare, 8),
      alternativeDiagnoses,
      references: safeList(parsed.references, 10),
      imageQualityNote:
        typeof parsed.imageQualityNote === 'string'
          ? parsed.imageQualityNote.trim().slice(0, 500)
          : '',
      retakeSuggestions: safeList(parsed.retakeSuggestions, 8),
      language,
      regionContext: region,
      provinceContext: province,
      analyzedImageCount: cleanedImages.length,
      modelName: MODEL_NAME,
      analyzedAt: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('PlantCare /api/diagnose error:', message);

    if (/429|RESOURCE_EXHAUSTED|quota/i.test(message)) {
      res.status(429).json({
        error: 'The AI diagnosis service has reached its rate limit. Please wait a moment and try again.',
      });
      return;
    }
    if (/403|PERMISSION_DENIED|API_KEY_INVALID|401/i.test(message)) {
      res.status(502).json({
        error: 'Please verify that GEMINI_API_KEY is configured properly in Settings > Secrets.',
      });
      return;
    }

    if (/UPSTREAM_TIMEOUT/i.test(message)) {
      res.status(504).json({
        error: 'The AI diagnosis request timed out. Please try again with fewer or smaller photos.',
      });
      return;
    }

    res.status(502).json({
      error: 'Failed to analyze the images due to an upstream service error. Please try again.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PlantCare AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start PlantCare AI server:', error);
  process.exit(1);
});
