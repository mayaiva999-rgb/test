import { useCallback, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { DiagnoseView, type UploadedSpecimenImage } from './components/DiagnoseView';
import { ResultsView } from './components/ResultsView';
import { CareGuideView } from './components/CareGuideView';
import { MethodologyView } from './components/MethodologyView';
import { HistoryView } from './components/HistoryView';
import { Footer } from './components/Footer';
import { useLanguage } from './i18n/LanguageContext';
import { auth, googleProvider, testFirestoreConnection } from './lib/firebase';
import {
  deleteCloudDiagnosis,
  deleteLocalDiagnosis,
  fetchCloudDiagnoses,
  loadLocalHistory,
  saveDiagnosisLocally,
  saveDiagnosisToCloud,
  updateCloudDiagnosis,
  updateLocalDiagnosis,
} from './lib/historyStore';
import type {
  AppView,
  DiagnosisResult,
  PlantPart,
  SampleSpecimen,
  SavedDiagnosisRecord,
  VietnamRegionId,
} from './types/diagnosis';

function getInitialView(): AppView {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'diagnose';
  const viewParam = params.get('view');
  if (
    viewParam === 'diagnose' ||
    viewParam === 'guide' ||
    viewParam === 'methodology' ||
    viewParam === 'history'
  ) {
    return viewParam;
  }
  return 'home';
}

export default function App() {
  const { language, t } = useLanguage();
  const [activeView, setActiveView] = useState<AppView>(getInitialView);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [pendingSpecimen, setPendingSpecimen] = useState<SampleSpecimen | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [activeResult, setActiveResult] = useState<DiagnosisResult | null>(null);
  const [activePreviewUrl, setActivePreviewUrl] = useState<string>('');
  const [activePreviewImages, setActivePreviewImages] = useState<string[]>([]);
  const [savedDestination, setSavedDestination] = useState<'cloud' | 'local' | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [historyRecords, setHistoryRecords] = useState<SavedDiagnosisRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  // Verify Firestore connectivity once on startup
  useEffect(() => {
    void testFirestoreConnection();
  }, []);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load history from Firestore (when signed in) or localStorage (guest)
  const refreshHistory = useCallback(
    async (currentUser: User | null) => {
      setHistoryError(null);
      if (!currentUser) {
        setHistoryRecords(loadLocalHistory());
        return;
      }
      setHistoryLoading(true);
      try {
        const cloudRecords = await fetchCloudDiagnoses(currentUser.uid);
        setHistoryRecords(cloudRecords);
      } catch {
        setHistoryError(t.history.loadError);
      } finally {
        setHistoryLoading(false);
      }
    },
    [t.history.loadError],
  );

  useEffect(() => {
    if (!authReady) return;
    void refreshHistory(user);
  }, [authReady, user, refreshHistory]);

  const navigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSignIn = async () => {
    try {
      setHistoryError(null);
      await signInWithPopup(auth, googleProvider);
    } catch {
      setHistoryError(t.history.signInError);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setSavedDestination(null);
    } catch {
      setHistoryError(t.history.signOutError);
    }
  };

  const handleTrySpecimen = (specimen: SampleSpecimen) => {
    setAnalysisError(null);
    setPendingSpecimen(specimen);
    navigate('diagnose');
  };

  const handleAnalyze = async (payload: {
    images: UploadedSpecimenImage[];
    plantPart: PlantPart;
    region: VietnamRegionId | '';
    province: string;
    weatherNote: string;
    userNotes: string;
    sampleImagePath?: string;
  }) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setSaveError(null);
    setSavedDestination(null);

    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          images: payload.images.map((item) => ({
            imageBase64: item.dataUrl,
            mimeType: item.mimeType,
          })),
          language,
          plantPart: payload.plantPart,
          region: payload.region,
          province: payload.province,
          weatherNote: payload.weatherNote,
          userNotes: payload.userNotes,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error || t.diagnose.errors.apiFallback);
      }

      const result: DiagnosisResult = {
        ...data,
        regionContext: data.regionContext ?? payload.region,
        provinceContext: data.provinceContext ?? payload.province,
        analyzedImageCount: data.analyzedImageCount ?? payload.images.length,
        sampleImagePath: payload.sampleImagePath ?? '',
      };

      const previewUrls = payload.images.map((item) => item.dataUrl);
      setActiveResult(result);
      setActivePreviewUrl(previewUrls[0] ?? '');
      setActivePreviewImages(previewUrls);
      navigate('results');
    } catch (error) {
      setAnalysisError(error instanceof Error ? error.message : t.diagnose.errors.apiFallback);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveCurrent = async (notes: string) => {
    if (!activeResult) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      if (user) {
        const record = await saveDiagnosisToCloud(user.uid, activeResult, notes);
        setHistoryRecords((prev) => [record, ...prev]);
        setSavedDestination('cloud');
      } else {
        const record = saveDiagnosisLocally(activeResult, notes);
        setHistoryRecords((prev) => [record, ...prev]);
        setSavedDestination('local');
      }
    } catch {
      setSaveError(user ? t.history.saveCloudError : t.history.saveLocalError);
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenRecord = (record: SavedDiagnosisRecord) => {
    setActiveResult({
      isPlantImage: record.status !== 'uncertain',
      plantSpecies: record.plantSpecies,
      plantPart: record.plantPart,
      status: record.status,
      diseaseName: record.diseaseName,
      scientificName: record.scientificName,
      confidenceScore: record.confidenceScore,
      confidenceLabel: record.confidenceLabel,
      severity: record.severity,
      summary: record.summary,
      visibleSymptoms: record.visibleSymptoms,
      possibleCauses: record.possibleCauses,
      treatments: record.treatments,
      prevention: record.prevention,
      references: record.references,
      imageQualityNote: record.imageQualityNote,
      retakeSuggestions: [],
      modelName: record.modelName,
      analyzedAt: record.createdAtIso,
      sampleImagePath: record.sampleImagePath,
    });
    setActivePreviewUrl(record.sampleImagePath);
    setActivePreviewImages(record.sampleImagePath ? [record.sampleImagePath] : []);
    setSavedDestination(record.source);
    navigate('results');
  };

  const handleUpdateRecord = async (
    record: SavedDiagnosisRecord,
    updates: { notes: string; confirmedBySpecialist: boolean },
  ) => {
    if (record.source === 'cloud' && user) {
      await updateCloudDiagnosis(user.uid, record.id, updates);
      setHistoryRecords((prev) =>
        prev.map((item) =>
          item.id === record.id
            ? { ...item, ...updates, updatedAtIso: new Date().toISOString() }
            : item,
        ),
      );
    } else {
      const next = updateLocalDiagnosis(record.id, updates);
      setHistoryRecords(next);
    }
  };

  const handleDeleteRecord = async (record: SavedDiagnosisRecord) => {
    if (record.source === 'cloud' && user) {
      await deleteCloudDiagnosis(user.uid, record.id);
      setHistoryRecords((prev) => prev.filter((item) => item.id !== record.id));
    } else {
      const next = deleteLocalDiagnosis(record.id);
      setHistoryRecords(next);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbf9] text-[#16221b]">
      <Header activeView={activeView} onNavigate={navigate} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            historyCount={historyRecords.length}
            onNavigate={navigate}
            onTrySpecimen={handleTrySpecimen}
          />
        )}

        {activeView === 'diagnose' && (
          <DiagnoseView
            initialSpecimen={pendingSpecimen}
            onClearInitialSpecimen={() => setPendingSpecimen(null)}
            isAnalyzing={isAnalyzing}
            analysisError={analysisError}
            onAnalyze={handleAnalyze}
          />
        )}

        {activeView === 'results' && activeResult && (
          <ResultsView
            result={activeResult}
            previewImageUrl={activePreviewUrl}
            previewImages={activePreviewImages}
            isSignedIn={Boolean(user)}
            isSaved={savedDestination !== null}
            savedDestination={savedDestination}
            isSaving={isSaving}
            saveError={saveError}
            onSave={handleSaveCurrent}
            onSignIn={handleSignIn}
            onScanAnother={() => navigate('diagnose')}
            onViewHistory={() => navigate('history')}
          />
        )}

        {activeView === 'results' && !activeResult && (
          <DiagnoseView
            initialSpecimen={null}
            onClearInitialSpecimen={() => {}}
            isAnalyzing={isAnalyzing}
            analysisError={analysisError}
            onAnalyze={handleAnalyze}
          />
        )}

        {activeView === 'guide' && <CareGuideView />}

        {activeView === 'methodology' && <MethodologyView />}

        {activeView === 'history' && (
          <HistoryView
            records={historyRecords}
            isLoading={historyLoading}
            loadError={historyError}
            userEmail={user?.email ?? null}
            authReady={authReady}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onOpenRecord={handleOpenRecord}
            onUpdateRecord={handleUpdateRecord}
            onDeleteRecord={handleDeleteRecord}
            onStartDiagnosis={() => navigate('diagnose')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
