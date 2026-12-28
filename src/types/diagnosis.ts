export type AppLanguage = 'vi' | 'en';

export type VietnamRegionId = 'north' | 'central' | 'south';

export type PlantPart =
  | 'leaf'
  | 'stem'
  | 'root'
  | 'fruit'
  | 'flower'
  | 'trunk_bark'
  | 'whole_plant';

export type DiagnosisStatus = 'healthy' | 'diseased' | 'uncertain';

export type ConfidenceLabel = 'high' | 'moderate' | 'low';

export type SeverityLevel = 'none' | 'low' | 'moderate' | 'high' | 'critical' | 'unknown';

export type EvidenceStatus =
  | 'established_visual_match'
  | 'preliminary_screening'
  | 'insufficient_evidence';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface LocalizedList {
  vi: string[];
  en: string[];
}

export interface AlternativeDiagnosis {
  name: string;
  scientificName: string;
  likelihood: 'moderate' | 'low';
  rationale: string;
}

export interface DiagnosisResult {
  isPlantImage: boolean;
  plantSpecies: string;
  plantPart: PlantPart;
  affectedParts?: PlantPart[];
  status: DiagnosisStatus;
  diseaseName: string;
  scientificName: string;
  confidenceScore: number;
  confidenceLabel: ConfidenceLabel;
  severity: SeverityLevel;
  evidenceStatus?: EvidenceStatus;
  summary: string;
  visibleSymptoms: string[];
  possibleCauses: string[];
  developmentAndTransmission?: string;
  treatments: string[];
  prevention: string[];
  additionalCare?: string[];
  alternativeDiagnoses?: AlternativeDiagnosis[];
  references: string[];
  imageQualityNote: string;
  retakeSuggestions: string[];
  language?: AppLanguage;
  regionContext?: VietnamRegionId | '';
  provinceContext?: string;
  analyzedImageCount?: number;
  modelName: string;
  analyzedAt: string;
  sampleImagePath?: string;
}

export interface SavedDiagnosisRecord {
  id: string;
  source: 'cloud' | 'local';
  ownerId: string;
  plantSpecies: string;
  plantPart: PlantPart;
  status: DiagnosisStatus;
  diseaseName: string;
  scientificName: string;
  confidenceScore: number;
  confidenceLabel: ConfidenceLabel;
  severity: SeverityLevel;
  summary: string;
  visibleSymptoms: string[];
  possibleCauses: string[];
  treatments: string[];
  prevention: string[];
  references: string[];
  imageQualityNote: string;
  sampleImagePath: string;
  notes: string;
  modelName: string;
  confirmedBySpecialist: boolean;
  createdAtIso: string;
  updatedAtIso: string;
}

export type DiseaseCategory =
  | 'Fungal'
  | 'Bacterial'
  | 'Viral'
  | 'Oomycete'
  | 'Algal'
  | 'Pest'
  | 'Abiotic'
  | 'Healthy Reference';

export interface DiseaseCatalogEntry {
  id: string;
  commonName: LocalizedText;
  scientificName: string;
  category: DiseaseCategory;
  evidenceBasis: 'confirmed_scientific' | 'field_reference';
  affectedCrops: LocalizedList;
  affectedParts: PlantPart[];
  regions: VietnamRegionId[];
  typicalSeverity: SeverityLevel;
  summary: LocalizedText;
  symptoms: LocalizedList;
  causes: LocalizedList;
  transmission: LocalizedText;
  treatments: LocalizedList;
  prevention: LocalizedList;
  references: { label: string; url: string }[];
  imagePath?: string;
  datasetSource: string;
}

export interface VietnamCropProfile {
  id: string;
  name: LocalizedText;
  scientificName: string;
  group: 'commercial' | 'vegetable';
  regions: VietnamRegionId[];
  watering: LocalizedText;
  fertilization: LocalizedText;
  pruning: LocalizedText;
  diseasePrevention: LocalizedText;
  keyDiseaseIds: string[];
}

export interface SampleSpecimen {
  id: string;
  title: LocalizedText;
  species: string;
  plantPart: PlantPart;
  description: LocalizedText;
  imagePath: string;
  note: LocalizedText;
}

export type AppView = 'home' | 'diagnose' | 'results' | 'guide' | 'methodology' | 'history';
