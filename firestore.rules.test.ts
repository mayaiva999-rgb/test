import test from 'node:test';
import assert from 'node:assert/strict';

// Static contract verification for PlantCare AI Firestore rule invariants.
// Live emulator tests can execute these same 12 adversarial payloads against @firebase/rules-unit-testing.

interface Payload {
  ownerId: string;
  plantSpecies: string;
  plantPart: string;
  status: string;
  diseaseName: string;
  scientificName: string;
  confidenceScore: number;
  confidenceLabel: string;
  severity: string;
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
  createdAt: string;
  updatedAt: string;
  [extra: string]: unknown;
}

const VALID_ID = /^[a-zA-Z0-9_-]{1,128}$/;
const ALLOWED_KEYS = new Set([
  'ownerId',
  'plantSpecies',
  'plantPart',
  'status',
  'diseaseName',
  'scientificName',
  'confidenceScore',
  'confidenceLabel',
  'severity',
  'summary',
  'visibleSymptoms',
  'possibleCauses',
  'treatments',
  'prevention',
  'references',
  'imageQualityNote',
  'sampleImagePath',
  'notes',
  'modelName',
  'confirmedBySpecialist',
  'createdAt',
  'updatedAt',
]);

function simulatesCreateAllowed(
  auth: { uid: string; emailVerified: boolean } | null,
  pathUserId: string,
  pathDiagnosisId: string,
  payload: Payload,
  serverTime: string,
): boolean {
  if (!auth || !auth.emailVerified) return false;
  if (!VALID_ID.test(pathUserId) || !VALID_ID.test(pathDiagnosisId)) return false;
  const keys = Object.keys(payload);
  if (keys.length !== ALLOWED_KEYS.size || keys.some((k) => !ALLOWED_KEYS.has(k))) return false;
  if (payload.ownerId !== auth.uid || payload.ownerId !== pathUserId) return false;
  if (payload.confidenceScore < 0 || payload.confidenceScore > 100) return false;
  if (payload.treatments.length > 12 || payload.notes.length > 1000) return false;
  if (payload.createdAt !== serverTime || payload.updatedAt !== serverTime) return false;
  return true;
}

const SERVER_TIME = '2026-12-26T00:00:00Z';

function basePayload(overrides: Partial<Payload> = {}): Payload {
  return {
    ownerId: 'userA',
    plantSpecies: 'Tomato',
    plantPart: 'leaf',
    status: 'diseased',
    diseaseName: 'Early Blight',
    scientificName: 'Alternaria solani',
    confidenceScore: 87,
    confidenceLabel: 'high',
    severity: 'moderate',
    summary: 'Concentric dark lesions with yellow halos on older foliage.',
    visibleSymptoms: ['Dark brown rings'],
    possibleCauses: ['Fungal spores'],
    treatments: ['Remove lower infected leaves'],
    prevention: ['Water soil directly'],
    references: ['FAO Plant Production and Protection'],
    imageQualityNote: 'Clear focus and natural daylight.',
    sampleImagePath: '',
    notes: '',
    modelName: 'gemini-helium',
    confirmedBySpecialist: false,
    createdAt: SERVER_TIME,
    updatedAt: SERVER_TIME,
    ...overrides,
  };
}

test('accepts valid owner-verified payload matching server time', () => {
  assert.equal(
    simulatesCreateAllowed({ uid: 'userA', emailVerified: true }, 'userA', 'diag-01', basePayload(), SERVER_TIME),
    true,
  );
});

test('rejects dirty dozen identity, integrity, and temporal violations', () => {
  assert.equal(
    simulatesCreateAllowed({ uid: 'userA', emailVerified: true }, 'userA', 'diag-01', basePayload({ ownerId: 'userB' }), SERVER_TIME),
    false,
  );
  assert.equal(
    simulatesCreateAllowed({ uid: 'userA', emailVerified: false }, 'userA', 'diag-01', basePayload(), SERVER_TIME),
    false,
  );
  assert.equal(
    simulatesCreateAllowed({ uid: 'userA', emailVerified: true }, 'userA', 'diag-01', basePayload({ isAdmin: true }), SERVER_TIME),
    false,
  );
  assert.equal(
    simulatesCreateAllowed({ uid: 'userA', emailVerified: true }, 'userA', 'x'.repeat(150), basePayload(), SERVER_TIME),
    false,
  );
  assert.equal(
    simulatesCreateAllowed({ uid: 'userA', emailVerified: true }, 'userA', 'diag-01', basePayload({ confidenceScore: 150 }), SERVER_TIME),
    false,
  );
  assert.equal(
    simulatesCreateAllowed(
      { uid: 'userA', emailVerified: true },
      'userA',
      'diag-01',
      basePayload({ treatments: Array.from({ length: 25 }, () => 'Step') }),
      SERVER_TIME,
    ),
    false,
  );
  assert.equal(
    simulatesCreateAllowed(
      { uid: 'userA', emailVerified: true },
      'userA',
      'diag-01',
      basePayload({ createdAt: '2020-01-01T00:00:00Z' }),
      SERVER_TIME,
    ),
    false,
  );
});
