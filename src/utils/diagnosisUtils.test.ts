import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFirestoreDiagnosisPayload,
  clampConfidence,
  computeConfusionMetrics,
  computeHistorySummary,
  deriveConfidenceLabel,
  filterCatalogEntries,
  filterCropProfiles,
  filterHistoryRecords,
  sanitizeExternalUrl,
  validateImageFile,
} from './diagnosisUtils';
import type {
  DiagnosisResult,
  DiseaseCatalogEntry,
  SavedDiagnosisRecord,
  VietnamCropProfile,
} from '../types/diagnosis';

test('clampConfidence bounds values safely to 0..100 integer range', () => {
  assert.equal(clampConfidence(-12), 0);
  assert.equal(clampConfidence(142.8), 100);
  assert.equal(clampConfidence(74.6), 75);
  assert.equal(clampConfidence(Number.NaN), 0);
});

test('deriveConfidenceLabel maps bands correctly', () => {
  assert.equal(deriveConfidenceLabel(90), 'high');
  assert.equal(deriveConfidenceLabel(75), 'high');
  assert.equal(deriveConfidenceLabel(62), 'moderate');
  assert.equal(deriveConfidenceLabel(49), 'low');
});

test('validateImageFile accepts supported types under 6MB and returns typed error keys', () => {
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 1024 * 500 }), null);
  assert.equal(validateImageFile({ type: 'image/png', size: 1024 * 100 }), null);
  assert.equal(validateImageFile({ type: 'image/webp', size: 1024 * 100 }), null);
  assert.equal(validateImageFile({ type: 'application/pdf', size: 1000 }), 'INVALID_TYPE');
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 0 }), 'EMPTY_FILE');
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 7 * 1024 * 1024 }), 'TOO_LARGE');
});

test('buildFirestoreDiagnosisPayload enforces blueprint bounds including trunk_bark', () => {
  const sample: DiagnosisResult = {
    isPlantImage: true,
    plantSpecies: 'Durian',
    plantPart: 'trunk_bark',
    status: 'diseased',
    diseaseName: 'Algal Spot',
    scientificName: 'Cephaleuros virescens',
    confidenceScore: 81.4,
    confidenceLabel: 'high',
    severity: 'moderate',
    summary: 'x'.repeat(1500),
    visibleSymptoms: Array.from({ length: 20 }, (_, i) => `Symptom ${i}`),
    possibleCauses: ['High humidity'],
    treatments: ['Prune canopy'],
    prevention: ['Improve airflow'],
    references: Array.from({ length: 15 }, (_, i) => `Ref ${i}`),
    imageQualityNote: 'Clear image',
    retakeSuggestions: [],
    modelName: 'gemini-helium',
    analyzedAt: '2026-12-26T00:00:00Z',
  };

  const payload = buildFirestoreDiagnosisPayload(sample, 'uid_123', 'Southern orchard');
  assert.equal(payload.ownerId, 'uid_123');
  assert.equal(payload.plantPart, 'trunk_bark');
  assert.equal(payload.confidenceScore, 81);
  assert.equal(payload.summary.length, 1200);
  assert.equal(payload.visibleSymptoms.length, 12);
  assert.equal(payload.references.length, 10);
});

test('filterCatalogEntries searches Vietnamese and English names plus region filter', () => {
  const entries: DiseaseCatalogEntry[] = [
    {
      id: 'durian',
      commonName: { vi: 'Bệnh cháy lá sầu riêng', en: 'Durian Leaf Blight' },
      scientificName: 'Rhizoctonia solani',
      category: 'Fungal',
      evidenceBasis: 'confirmed_scientific',
      affectedCrops: { vi: ['Sầu riêng'], en: ['Durian'] },
      affectedParts: ['leaf', 'stem'],
      regions: ['south', 'central'],
      typicalSeverity: 'high',
      summary: { vi: 'Phổ biến mùa mưa', en: 'Rainy season foliar disease' },
      symptoms: { vi: ['Cháy đầu lá'], en: ['Tip blight'] },
      causes: { vi: ['Nấm'], en: ['Fungus'] },
      transmission: { vi: 'Mưa gió', en: 'Rain splash' },
      treatments: { vi: ['Tỉa lá'], en: ['Prune'] },
      prevention: { vi: ['Thông thoáng'], en: ['Airflow'] },
      references: [],
      datasetSource: 'PPRI',
    },
    {
      id: 'rice',
      commonName: { vi: 'Bệnh đạo ôn lúa', en: 'Rice Leaf Blast' },
      scientificName: 'Pyricularia oryzae',
      category: 'Fungal',
      evidenceBasis: 'confirmed_scientific',
      affectedCrops: { vi: ['Lúa'], en: ['Rice'] },
      affectedParts: ['leaf'],
      regions: ['north', 'central', 'south'],
      typicalSeverity: 'high',
      summary: { vi: 'Vết hình thoi', en: 'Diamond lesions' },
      symptoms: { vi: ['Hình thoi'], en: ['Diamond spots'] },
      causes: { vi: ['Nấm'], en: ['Fungus'] },
      transmission: { vi: 'Gió', en: 'Wind' },
      treatments: { vi: ['Giảm đạm'], en: ['Reduce N'] },
      prevention: { vi: ['Giống kháng'], en: ['Resistant cultivar'] },
      references: [],
      datasetSource: 'FAO',
    },
  ];

  assert.equal(filterCatalogEntries(entries, 'sầu riêng', 'all', 'all', 'south').length, 1);
  assert.equal(filterCatalogEntries(entries, 'blast', 'leaf', 'Fungal', 'north').length, 1);
  assert.equal(filterCatalogEntries(entries, 'durian', 'all', 'all', 'north').length, 0);
});

test('filterCropProfiles filters by crop group, region, and bilingual search', () => {
  const crops: VietnamCropProfile[] = [
    {
      id: 'durian',
      name: { vi: 'Sầu riêng', en: 'Durian' },
      scientificName: 'Durio zibethinus',
      group: 'commercial',
      regions: ['south', 'central'],
      watering: { vi: '', en: '' },
      fertilization: { vi: '', en: '' },
      pruning: { vi: '', en: '' },
      diseasePrevention: { vi: '', en: '' },
      keyDiseaseIds: [],
    },
    {
      id: 'cabbage',
      name: { vi: 'Bắp cải', en: 'Cabbage' },
      scientificName: 'Brassica oleracea',
      group: 'vegetable',
      regions: ['north'],
      watering: { vi: '', en: '' },
      fertilization: { vi: '', en: '' },
      pruning: { vi: '', en: '' },
      diseasePrevention: { vi: '', en: '' },
      keyDiseaseIds: [],
    },
  ];

  assert.equal(filterCropProfiles(crops, 'bắp cải', 'vegetable', 'north').length, 1);
  assert.equal(filterCropProfiles(crops, '', 'commercial', 'south').length, 1);
  assert.equal(filterCropProfiles(crops, 'durian', 'vegetable', 'all').length, 0);
});

test('computeConfusionMetrics computes exact accuracy, precision, recall, and macro F1', () => {
  const metrics = computeConfusionMetrics(
    [
      [8, 2],
      [1, 9],
    ],
    ['Healthy', 'Diseased'],
  );
  assert.equal(metrics.totalSamples, 20);
  assert.equal(metrics.accuracy, 17 / 20);
  assert.equal(metrics.perClass[0].precision, 8 / 9);
  assert.equal(metrics.perClass[0].recall, 8 / 10);
  assert.ok(metrics.macroF1 > 0.84 && metrics.macroF1 < 0.86);
});

test('filterHistoryRecords and computeHistorySummary summarize accurately', () => {
  const mk = (id: string, status: SavedDiagnosisRecord['status'], species: string, confirmed = false): SavedDiagnosisRecord => ({
    id,
    source: 'local',
    ownerId: 'local',
    plantSpecies: species,
    plantPart: 'leaf',
    status,
    diseaseName: status === 'healthy' ? 'Healthy' : 'Leaf Blight',
    scientificName: '',
    confidenceScore: 80,
    confidenceLabel: 'high',
    severity: status === 'healthy' ? 'none' : 'moderate',
    summary: 'Summary',
    visibleSymptoms: [],
    possibleCauses: [],
    treatments: [],
    prevention: [],
    references: [],
    imageQualityNote: '',
    sampleImagePath: '',
    notes: '',
    modelName: 'gemini-helium',
    confirmedBySpecialist: confirmed,
    createdAtIso: '2026-12-26T00:00:00Z',
    updatedAtIso: '2026-12-26T00:00:00Z',
  });
  const list = [mk('1', 'healthy', 'Pepper', false), mk('2', 'diseased', 'Durian', true), mk('3', 'uncertain', 'Rice', false)];
  const summary = computeHistorySummary(list);
  assert.deepEqual(summary, { total: 3, healthy: 1, diseased: 1, uncertain: 1, confirmed: 1 });
  assert.equal(filterHistoryRecords(list, 'diseased', 'dur').length, 1);
});

test('sanitizeExternalUrl blocks unsafe schemes', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(sanitizeExternalUrl('data:text/html,hi'), '#');
  assert.equal(sanitizeExternalUrl('https://ppri.org.vn/'), 'https://ppri.org.vn/');
});
