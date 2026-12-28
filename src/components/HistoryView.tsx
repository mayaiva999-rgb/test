import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  ExternalLink,
  HelpCircle,
  Loader2,
  LogIn,
  LogOut,
  Search,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { DiagnosisStatus, SavedDiagnosisRecord } from '../types/diagnosis';
import {
  computeHistorySummary,
  filterHistoryRecords,
  formatRecordDate,
} from '../utils/diagnosisUtils';
import { SafeSpecimenImage } from './SafeSpecimenImage';

interface HistoryViewProps {
  records: SavedDiagnosisRecord[];
  isLoading: boolean;
  loadError: string | null;
  userEmail: string | null;
  authReady: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onOpenRecord: (record: SavedDiagnosisRecord) => void;
  onUpdateRecord: (
    record: SavedDiagnosisRecord,
    updates: { notes: string; confirmedBySpecialist: boolean },
  ) => Promise<void>;
  onDeleteRecord: (record: SavedDiagnosisRecord) => Promise<void>;
  onStartDiagnosis: () => void;
}

export function HistoryView({
  records,
  isLoading,
  loadError,
  userEmail,
  authReady,
  onSignIn,
  onSignOut,
  onOpenRecord,
  onUpdateRecord,
  onDeleteRecord,
  onStartDiagnosis,
}: HistoryViewProps) {
  const { language, t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<DiagnosisStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState('');
  const [draftConfirmed, setDraftConfirmed] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);

  const statusFilters: { id: DiagnosisStatus | 'all'; label: string }[] = [
    { id: 'all', label: t.history.filterAll },
    { id: 'healthy', label: t.history.filterHealthy },
    { id: 'diseased', label: t.history.filterDiseased },
    { id: 'uncertain', label: t.history.filterUncertain },
  ];

  const summary = useMemo(() => computeHistorySummary(records), [records]);
  const filtered = useMemo(
    () => filterHistoryRecords(records, statusFilter, searchQuery),
    [records, statusFilter, searchQuery],
  );

  const startEdit = (record: SavedDiagnosisRecord) => {
    setEditingId(record.id);
    setDraftNotes(record.notes);
    setDraftConfirmed(record.confirmedBySpecialist);
  };

  const commitEdit = async (record: SavedDiagnosisRecord) => {
    setActionBusyId(record.id);
    try {
      await onUpdateRecord(record, { notes: draftNotes, confirmedBySpecialist: draftConfirmed });
      setEditingId(null);
    } finally {
      setActionBusyId(null);
    }
  };

  const commitDelete = async (record: SavedDiagnosisRecord) => {
    setActionBusyId(record.id);
    try {
      await onDeleteRecord(record);
      setConfirmDeleteId(null);
    } finally {
      setActionBusyId(null);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
      {/* Header & Account Sync */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-[#1f5b3f] mb-2">{t.history.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#16221b] mb-2">
            {t.history.title}
          </h1>
          <p className="text-sm text-[#4b5d52]">
            {userEmail ? t.history.subtitleCloud(userEmail) : t.history.subtitleLocal}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {authReady &&
            (userEmail ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#16221b] bg-white border border-[#dce3da] hover:border-[#1f5b3f] rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                {t.history.signOut}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#16221b] bg-white border border-[#dce3da] hover:border-[#1f5b3f] rounded-lg transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                {t.history.signIn}
              </button>
            ))}

          <button
            type="button"
            onClick={onStartDiagnosis}
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors cursor-pointer"
          >
            {t.history.newScan}
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#dce3da]">
        <div>
          <p className="text-xs text-[#697a70] mb-1">{t.history.statTotal}</p>
          <p className="font-mono text-2xl font-semibold text-[#16221b] tabular-nums">
            {summary.total}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#697a70] mb-1">{t.history.statHealthy}</p>
          <p className="font-mono text-2xl font-semibold text-[#1f5b3f] tabular-nums">
            {summary.healthy}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#697a70] mb-1">{t.history.statDiseased}</p>
          <p className="font-mono text-2xl font-semibold text-[#b42318] tabular-nums">
            {summary.diseased}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#697a70] mb-1">{t.history.statConfirmed}</p>
          <p className="font-mono text-2xl font-semibold text-[#16221b] tabular-nums">
            {summary.confirmed}
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] rounded-lg self-start">
          {statusFilters.map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                    : 'text-[#4b5d52] hover:text-[#16221b]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-[#697a70] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={t.history.searchPlaceholder}
            placeholder={t.history.searchPlaceholder}
            className="w-full rounded-lg border border-[#dce3da] bg-white pl-9 pr-3 py-2 text-sm text-[#16221b] placeholder:text-[#697a70]/70 focus:border-[#1f5b3f] focus:outline-none"
          />
        </div>
      </div>

      {/* States */}
      {loadError && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-[#fdeceb] border border-[#f5c6c2] text-sm text-[#912018]"
        >
          {loadError}
        </div>
      )}

      {isLoading ? (
        <div className="py-16 flex flex-col items-center justify-center text-[#4b5d52]">
          <Loader2 className="w-6 h-6 animate-spin mb-3 text-[#1f5b3f]" aria-hidden="true" />
          <p className="text-sm">{t.history.loading}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-[#dce3da] rounded-2xl p-12 text-center space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#16221b]">
            {records.length === 0 ? t.history.emptyTitle : t.history.emptyFilteredTitle}
          </h2>
          <p className="text-sm text-[#4b5d52] max-w-md mx-auto">
            {records.length === 0 ? t.history.emptyBody : t.history.emptyFilteredBody}
          </p>
          {records.length === 0 && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onStartDiagnosis}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors cursor-pointer"
              >
                {t.history.startBtn}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((record) => {
            const isEditing = editingId === record.id;
            const isConfirmingDelete = confirmDeleteId === record.id;
            const isBusy = actionBusyId === record.id;
            const sevLabel = (t.severity[record.severity] ?? t.severity.unknown).label;
            const partLabel = t.parts[record.plantPart] ?? record.plantPart;

            const StatusIcon =
              record.status === 'healthy'
                ? CheckCircle2
                : record.status === 'uncertain'
                  ? HelpCircle
                  : AlertTriangle;

            const statusTone =
              record.status === 'healthy'
                ? 'text-[#1f5b3f]'
                : record.status === 'uncertain'
                  ? 'text-[#b45309]'
                  : 'text-[#b42318]';

            return (
              <article
                key={record.id}
                className="bg-white border border-[#dce3da] rounded-2xl p-5 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-[#dce3da] bg-[#f2f5f1]">
                      <SafeSpecimenImage
                        src={record.sampleImagePath}
                        alt={record.plantSpecies}
                        fallbackLabel={partLabel}
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#697a70]">
                        <span>{formatRecordDate(record.createdAtIso, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{record.plantSpecies}</span>
                        <span aria-hidden="true">·</span>
                        <span>{partLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          {record.source === 'cloud' ? (
                            <Cloud className="w-3 h-3" aria-hidden="true" />
                          ) : (
                            <Smartphone className="w-3 h-3" aria-hidden="true" />
                          )}
                          {record.source === 'cloud' ? t.history.cloudBadge : t.history.localBadge}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#16221b] flex flex-wrap items-center gap-2">
                        <StatusIcon className={`w-4 h-4 shrink-0 ${statusTone}`} aria-hidden="true" />
                        <span>{record.diseaseName}</span>
                      </h2>
                      <p className="text-xs text-[#4b5d52] tabular-nums">
                        {t.history.confidenceText(record.confidenceScore)} · {sevLabel} ·{' '}
                        {record.confirmedBySpecialist
                          ? t.history.confirmedLabel
                          : t.history.predictionLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-start md:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenRecord(record)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1f5b3f] bg-[#e6efe9] hover:bg-[#d8e6dd] rounded-lg transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.history.openReport}
                    </button>
                    <button
                      type="button"
                      onClick={() => (isEditing ? setEditingId(null) : startEdit(record))}
                      className="px-3.5 py-2 text-xs font-medium text-[#16221b] bg-[#f2f5f1] hover:bg-[#e6efe9] rounded-lg transition-colors cursor-pointer"
                    >
                      {isEditing ? t.history.cancelEdit : t.history.editNotes}
                    </button>
                    {!isConfirmingDelete ? (
                      <button
                        type="button"
                        aria-label={t.history.deleteAria(record.diseaseName)}
                        onClick={() => setConfirmDeleteId(record.id)}
                        className="p-2 text-[#697a70] hover:text-[#b42318] hover:bg-[#fdeceb] rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void commitDelete(record)}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#b42318] hover:bg-[#912018] rounded-md cursor-pointer"
                        >
                          {t.history.confirmDelete}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 text-xs text-[#4b5d52] hover:bg-[#f2f5f1] rounded-md cursor-pointer"
                        >
                          {t.history.cancel}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {!isEditing && record.notes && (
                  <p className="text-sm text-[#4b5d52] bg-[#fafbf9] border border-[#dce3da] rounded-lg px-4 py-2.5">
                    {record.notes}
                  </p>
                )}

                {isEditing && (
                  <div className="pt-3 border-t border-[#dce3da] space-y-3">
                    <textarea
                      rows={2}
                      maxLength={1000}
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      aria-label={t.history.editNotes}
                      placeholder={t.history.editPlaceholder}
                      className="w-full rounded-lg border border-[#dce3da] bg-[#fafbf9] px-3.5 py-2 text-sm text-[#16221b] focus:border-[#1f5b3f] focus:outline-none resize-none"
                    />
                    <label className="inline-flex items-center gap-2 text-sm text-[#16221b] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draftConfirmed}
                        onChange={(e) => setDraftConfirmed(e.target.checked)}
                        className="w-4 h-4 accent-[#1f5b3f]"
                      />
                      {t.history.specialistCheckbox}
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void commitEdit(record)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                      >
                        {isBusy ? t.history.saving : t.history.saveChanges}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 py-2 text-xs font-medium text-[#4b5d52] hover:bg-[#f2f5f1] rounded-lg cursor-pointer"
                      >
                        {t.history.cancel}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
