import type {
  AppLanguage,
  ConfidenceLabel,
  DiagnosisResult,
  DiseaseCatalogEntry,
  PlantPart,
  SavedDiagnosisRecord,
  SeverityLevel,
  VietnamCropProfile,
  VietnamRegionId,
} from '../types/diagnosis';

export const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;
export const MAX_IMAGES_PER_SCAN = 4;
export const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;

export const PLANT_PART_LABELS: Record<PlantPart, string> = {
  leaf: 'Leaf',
  stem: 'Stem / Branch',
  root: 'Root',
  fruit: 'Fruit',
  flower: 'Flower',
  trunk_bark: 'Trunk / Bark',
  whole_plant: 'Whole Plant',
};

export const SEVERITY_META: Record<
  SeverityLevel,
  { label: string; description: string; toneClass: string; levelIndex: number }
> = {
  none: {
    label: 'No disease signs',
    description: 'Tissue appears uniform and free of visible lesions.',
    toneClass: 'text-[#1f5b3f]',
    levelIndex: 0,
  },
  low: {
    label: 'Low severity',
    description: 'Early or localized symptoms; cultural care is usually effective.',
    toneClass: 'text-[#2b6cb0]',
    levelIndex: 1,
  },
  moderate: {
    label: 'Moderate severity',
    description: 'Spreading symptoms requiring prompt pruning, sanitation, and monitoring.',
    toneClass: 'text-[#b45309]',
    levelIndex: 2,
  },
  high: {
    label: 'High severity',
    description: 'Significant foliar or tissue involvement; consult local extension guidance.',
    toneClass: 'text-[#b42318]',
    levelIndex: 3,
  },
  critical: {
    label: 'Critical severity',
    description: 'Severe systemic decline or acute spread; isolate specimen immediately.',
    toneClass: 'text-[#912018]',
    levelIndex: 4,
  },
  unknown: {
    label: 'Undetermined',
    description: 'Image clarity or visual cues are insufficient to estimate severity.',
    toneClass: 'text-[#4b5d52]',
    levelIndex: -1,
  },
};

export function deriveConfidenceLabel(score: number): ConfidenceLabel {
  const clamped = clampConfidence(score);
  if (clamped >= 75) return 'high';
  if (clamped >= 50) return 'moderate';
  return 'low';
}

export function clampConfidence(score: number): number {
  if (!Number.isFinite(score)) return 0;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function validateImageFile(file: { type: string; size: number }): string | null {
  if (!SUPPORTED_IMAGE_TYPES.includes(file.type as (typeof SUPPORTED_IMAGE_TYPES)[number])) {
    return 'INVALID_TYPE';
  }
  if (file.size <= 0) {
    return 'EMPTY_FILE';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'TOO_LARGE';
  }
  return null;
}

export function formatRecordDate(isoString: string, language: AppLanguage = 'vi'): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return language === 'vi' ? 'Không rõ ngày' : 'Unknown date';
  return new Intl.DateTimeFormat(language === 'vi' ? 'vi-VN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function buildFirestoreDiagnosisPayload(
  result: DiagnosisResult,
  ownerId: string,
  notes: string,
) {
  const clampStr = (value: string, max: number) => value.trim().slice(0, max);
  const clampList = (items: string[], maxItems: number, maxLen = 300) =>
    items
      .filter((item) => typeof item === 'string' && item.trim().length > 0)
      .slice(0, maxItems)
      .map((item) => item.trim().slice(0, maxLen));

  const confidenceScore = clampConfidence(result.confidenceScore);

  return {
    ownerId: clampStr(ownerId, 128),
    plantSpecies: clampStr(result.plantSpecies || 'Unidentified plant specimen', 160),
    plantPart: result.plantPart,
    status: result.status,
    diseaseName: clampStr(result.diseaseName || 'Unclear — Additional Images Needed', 180),
    scientificName: clampStr(result.scientificName || '', 180),
    confidenceScore,
    confidenceLabel: deriveConfidenceLabel(confidenceScore),
    severity: result.severity,
    summary: clampStr(result.summary || 'Visual screening completed.', 1200),
    visibleSymptoms: clampList(result.visibleSymptoms, 12),
    possibleCauses: clampList(result.possibleCauses, 12),
    treatments: clampList(result.treatments, 12),
    prevention: clampList(result.prevention, 12),
    references: clampList(result.references, 10, 260),
    imageQualityNote: clampStr(result.imageQualityNote || '', 500),
    sampleImagePath: clampStr(result.sampleImagePath || '', 260),
    notes: clampStr(notes || '', 1000),
    modelName: clampStr(result.modelName || 'gemini-3.5-flash-lite', 80),
    confirmedBySpecialist: false,
  };
}

export function filterCatalogEntries(
  entries: DiseaseCatalogEntry[],
  searchQuery: string,
  partFilter: PlantPart | 'all',
  categoryFilter: DiseaseCatalogEntry['category'] | 'all',
  regionFilter: VietnamRegionId | 'all' = 'all',
): DiseaseCatalogEntry[] {
  const q = searchQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    if (partFilter !== 'all' && !entry.affectedParts.includes(partFilter)) {
      return false;
    }
    if (categoryFilter !== 'all' && entry.category !== categoryFilter) {
      return false;
    }
    if (regionFilter !== 'all' && !entry.regions.includes(regionFilter)) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      entry.commonName.vi,
      entry.commonName.en,
      entry.scientificName,
      entry.category,
      entry.summary.vi,
      entry.summary.en,
      ...entry.affectedCrops.vi,
      ...entry.affectedCrops.en,
      ...entry.symptoms.vi,
      ...entry.symptoms.en,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function filterCropProfiles(
  crops: VietnamCropProfile[],
  searchQuery: string,
  groupFilter: VietnamCropProfile['group'] | 'all',
  regionFilter: VietnamRegionId | 'all',
): VietnamCropProfile[] {
  const q = searchQuery.trim().toLowerCase();
  return crops.filter((crop) => {
    if (groupFilter !== 'all' && crop.group !== groupFilter) return false;
    if (regionFilter !== 'all' && !crop.regions.includes(regionFilter)) return false;
    if (!q) return true;
    return [crop.name.vi, crop.name.en, crop.scientificName].join(' ').toLowerCase().includes(q);
  });
}

export function filterHistoryRecords(
  records: SavedDiagnosisRecord[],
  statusFilter: SavedDiagnosisRecord['status'] | 'all',
  searchQuery: string,
): SavedDiagnosisRecord[] {
  const q = searchQuery.trim().toLowerCase();
  return records.filter((record) => {
    if (statusFilter !== 'all' && record.status !== statusFilter) return false;
    if (!q) return true;
    return [record.plantSpecies, record.diseaseName, record.scientificName, record.notes, record.plantPart]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
}

export function computeHistorySummary(records: SavedDiagnosisRecord[]) {
  const total = records.length;
  const healthy = records.filter((r) => r.status === 'healthy').length;
  const diseased = records.filter((r) => r.status === 'diseased').length;
  const uncertain = records.filter((r) => r.status === 'uncertain').length;
  const confirmed = records.filter((r) => r.confirmedBySpecialist).length;
  return { total, healthy, diseased, uncertain, confirmed };
}

export function computeConfusionMetrics(matrix: number[][], classLabels: string[]) {
  let totalCorrect = 0;
  let totalSamples = 0;
  const perClass = classLabels.map((label, idx) => {
    const rowSum = matrix[idx].reduce((acc, v) => acc + v, 0);
    const colSum = matrix.reduce((acc, row) => acc + (row[idx] ?? 0), 0);
    const tp = matrix[idx][idx] ?? 0;
    totalCorrect += tp;
    totalSamples += rowSum;
    const precision = colSum > 0 ? tp / colSum : 0;
    const recall = rowSum > 0 ? tp / rowSum : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    return { label, tp, support: rowSum, precision, recall, f1 };
  });
  const accuracy = totalSamples > 0 ? totalCorrect / totalSamples : 0;
  const macroF1 = perClass.length > 0 ? perClass.reduce((acc, c) => acc + c.f1, 0) / perClass.length : 0;
  return { accuracy, macroF1, totalSamples, perClass };
}

export function sanitizeExternalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

export function sanitizeRecordId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  return cleaned || `diag-${Date.now()}`;
}
