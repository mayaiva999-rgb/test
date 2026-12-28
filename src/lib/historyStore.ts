import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { DiagnosisResult, SavedDiagnosisRecord } from '../types/diagnosis';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { buildFirestoreDiagnosisPayload, sanitizeRecordId } from '../utils/diagnosisUtils';

const LOCAL_HISTORY_KEY = 'plantcare_ai_local_history_v1';

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

export function loadLocalHistory(): SavedDiagnosisRecord[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalHistory(records: SavedDiagnosisRecord[]): void {
  try {
    window.localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(records.slice(0, 50)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function saveDiagnosisLocally(
  result: DiagnosisResult,
  notes: string,
): SavedDiagnosisRecord {
  const now = new Date().toISOString();
  const payload = buildFirestoreDiagnosisPayload(result, 'local-device', notes);
  const record: SavedDiagnosisRecord = {
    id: sanitizeRecordId(`local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
    source: 'local',
    ...payload,
    createdAtIso: now,
    updatedAtIso: now,
  };
  const current = loadLocalHistory();
  saveLocalHistory([record, ...current]);
  return record;
}

export function updateLocalDiagnosis(
  recordId: string,
  updates: { notes: string; confirmedBySpecialist: boolean },
): SavedDiagnosisRecord[] {
  const now = new Date().toISOString();
  const next = loadLocalHistory().map((item) =>
    item.id === recordId
      ? {
          ...item,
          notes: updates.notes.trim().slice(0, 1000),
          confirmedBySpecialist: updates.confirmedBySpecialist,
          updatedAtIso: now,
        }
      : item,
  );
  saveLocalHistory(next);
  return next;
}

export function deleteLocalDiagnosis(recordId: string): SavedDiagnosisRecord[] {
  const next = loadLocalHistory().filter((item) => item.id !== recordId);
  saveLocalHistory(next);
  return next;
}

export async function fetchCloudDiagnoses(uid: string): Promise<SavedDiagnosisRecord[]> {
  if (!auth.currentUser || auth.currentUser.uid !== uid) return [];
  const colPath = `users/${uid}/diagnoses`;
  try {
    const q = query(
      collection(db, colPath),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((snap) => {
      const data = snap.data();
      return {
        id: snap.id,
        source: 'cloud',
        ownerId: String(data.ownerId ?? uid),
        plantSpecies: String(data.plantSpecies ?? 'Unidentified plant specimen'),
        plantPart: data.plantPart ?? 'leaf',
        status: data.status ?? 'uncertain',
        diseaseName: String(data.diseaseName ?? 'Unclear'),
        scientificName: String(data.scientificName ?? ''),
        confidenceScore: Number(data.confidenceScore ?? 0),
        confidenceLabel: data.confidenceLabel ?? 'low',
        severity: data.severity ?? 'unknown',
        summary: String(data.summary ?? ''),
        visibleSymptoms: Array.isArray(data.visibleSymptoms) ? data.visibleSymptoms : [],
        possibleCauses: Array.isArray(data.possibleCauses) ? data.possibleCauses : [],
        treatments: Array.isArray(data.treatments) ? data.treatments : [],
        prevention: Array.isArray(data.prevention) ? data.prevention : [],
        references: Array.isArray(data.references) ? data.references : [],
        imageQualityNote: String(data.imageQualityNote ?? ''),
        sampleImagePath: String(data.sampleImagePath ?? ''),
        notes: String(data.notes ?? ''),
        modelName: String(data.modelName ?? 'gemini-helium'),
        confirmedBySpecialist: Boolean(data.confirmedBySpecialist),
        createdAtIso: toIsoString(data.createdAt),
        updatedAtIso: toIsoString(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function saveDiagnosisToCloud(
  uid: string,
  result: DiagnosisResult,
  notes: string,
): Promise<SavedDiagnosisRecord> {
  const colPath = `users/${uid}/diagnoses`;
  const payload = buildFirestoreDiagnosisPayload(result, uid, notes);
  try {
    const docRef = await addDoc(collection(db, colPath), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const now = new Date().toISOString();
    return {
      id: docRef.id,
      source: 'cloud',
      ...payload,
      createdAtIso: now,
      updatedAtIso: now,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, colPath);
  }
}

export async function updateCloudDiagnosis(
  uid: string,
  recordId: string,
  updates: { notes: string; confirmedBySpecialist: boolean },
): Promise<void> {
  const docPath = `users/${uid}/diagnoses/${recordId}`;
  try {
    await updateDoc(doc(db, docPath), {
      notes: updates.notes.trim().slice(0, 1000),
      confirmedBySpecialist: updates.confirmedBySpecialist,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteCloudDiagnosis(uid: string, recordId: string): Promise<void> {
  const docPath = `users/${uid}/diagnoses/${recordId}`;
  try {
    await deleteDoc(doc(db, docPath));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
