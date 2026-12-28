import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  HelpCircle,
  Loader2,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { DiagnosisResult } from '../types/diagnosis';
import { SEVERITY_META, formatRecordDate } from '../utils/diagnosisUtils';
import { SafeSpecimenImage } from './SafeSpecimenImage';

interface ResultsViewProps {
  result: DiagnosisResult;
  previewImageUrl: string;
  previewImages?: string[];
  isSignedIn: boolean;
  isSaved: boolean;
  savedDestination: 'cloud' | 'local' | null;
  isSaving: boolean;
  saveError: string | null;
  onSave: (notes: string) => Promise<void>;
  onSignIn: () => Promise<void>;
  onScanAnother: () => void;
  onViewHistory: () => void;
}

export function ResultsView({
  result,
  previewImageUrl,
  previewImages = [],
  isSignedIn,
  isSaved,
  savedDestination,
  isSaving,
  saveError,
  onSave,
  onSignIn,
  onScanAnother,
  onViewHistory,
}: ResultsViewProps) {
  const { language, t } = useLanguage();
  const [notes, setNotes] = useState('');
  const severityBase = SEVERITY_META[result.severity] ?? SEVERITY_META.unknown;
  const severityCopy = t.severity[result.severity] ?? t.severity.unknown;
  const gallery =
    previewImages.length > 0
      ? previewImages
      : previewImageUrl
        ? [previewImageUrl]
        : result.sampleImagePath
          ? [result.sampleImagePath]
          : [];

  const statusMeta =
    result.status === 'healthy'
      ? {
          label: t.results.statusHealthy,
          icon: CheckCircle2,
          tone: 'text-[#1f5b3f]',
          surface: 'bg-[#e6efe9] border-[#c2dacb]',
        }
      : result.status === 'uncertain'
        ? {
            label: t.results.statusUncertain,
            icon: HelpCircle,
            tone: 'text-[#b45309]',
            surface: 'bg-[#fef3e2] border-[#f2d39c]',
          }
        : {
            label: t.results.statusDiseased,
            icon: AlertTriangle,
            tone: 'text-[#b42318]',
            surface: 'bg-[#fdeceb] border-[#f5c6c2]',
          };

  const StatusIcon = statusMeta.icon;
  const evidenceLabel =
    result.evidenceStatus === 'established_visual_match'
      ? t.results.evidenceEstablished
      : result.evidenceStatus === 'insufficient_evidence'
        ? t.results.evidenceInsufficient
        : t.results.evidencePreliminary;

  const affectedPartsList =
    result.affectedParts && result.affectedParts.length > 0
      ? result.affectedParts
      : [result.plantPart];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 space-y-10">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <button
          type="button"
          onClick={onScanAnother}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4b5d52] hover:text-[#16221b] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.results.scanAnother}
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#16221b] bg-white border border-[#dce3da] hover:border-[#1f5b3f] rounded-lg transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            {t.results.printReport}
          </button>

          {isSaved ? (
            <button
              type="button"
              onClick={onViewHistory}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#1f5b3f] bg-[#e6efe9] border border-[#c2dacb] rounded-lg cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              {savedDestination === 'cloud' ? t.results.savedCloud : t.results.savedLocal}
            </button>
          ) : (
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void onSave(notes)}
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              )}
              {t.results.saveTop}
            </button>
          )}
        </div>
      </div>

      {/* Primary Summary Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5">
          {gallery.length <= 1 ? (
            <div className="h-[280px] sm:h-[340px] lg:h-full rounded-2xl overflow-hidden border border-[#dce3da] bg-[#f2f5f1]">
              <SafeSpecimenImage
                src={gallery[0] ?? ''}
                alt={result.plantSpecies}
                className="w-full h-full object-contain bg-[#f2f5f1]"
                fallbackLabel={result.plantSpecies}
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 h-full">
              {gallery.map((src, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-[#dce3da] bg-[#f2f5f1]"
                >
                  <SafeSpecimenImage
                    src={src}
                    alt={`${result.plantSpecies} (${idx + 1})`}
                    className="w-full h-full object-contain bg-[#f2f5f1]"
                    fallbackLabel={result.plantSpecies}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-[#dce3da] rounded-2xl p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#697a70] mb-3">
              <span>{result.plantSpecies}</span>
              <span aria-hidden="true">·</span>
              <span>{formatRecordDate(result.analyzedAt, language)}</span>
              <span aria-hidden="true">·</span>
              <span>{t.results.modelPredictionTag}</span>
              {result.analyzedImageCount && result.analyzedImageCount > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{t.results.imagesAnalyzed(result.analyzedImageCount)}</span>
                </>
              )}
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium mb-4 ${statusMeta.surface} ${statusMeta.tone}`}
            >
              <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{statusMeta.label}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#16221b] mb-1.5">
              {result.diseaseName}
            </h1>
            {result.scientificName && (
              <p className="text-sm italic text-[#697a70] mb-2">{result.scientificName}</p>
            )}
            <p className="text-xs font-medium text-[#4b5d52] mb-4">{evidenceLabel}</p>

            <p className="text-sm sm:text-base text-[#4b5d52] leading-relaxed">{result.summary}</p>
          </div>

          <div className="pt-5 border-t border-[#dce3da] space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs text-[#697a70]">{t.results.confidenceLabel}</span>
                  <span className="font-mono text-2xl font-semibold text-[#16221b] tabular-nums">
                    {result.confidenceScore}%
                  </span>
                </div>
                <div className="w-full h-2 bg-[#f2f5f1] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      result.confidenceScore >= 75
                        ? 'bg-[#1f5b3f]'
                        : result.confidenceScore >= 50
                          ? 'bg-[#b45309]'
                          : 'bg-[#b42318]'
                    }`}
                    style={{ width: `${result.confidenceScore}%` }}
                  />
                </div>
                <p className="text-xs text-[#697a70] mt-1.5">
                  {t.results.confidenceBand[result.confidenceLabel]} · {t.results.confidenceNote}
                </p>
              </div>

              <div>
                <span className="block text-xs text-[#697a70] mb-2">{t.results.severityLabel}</span>
                <p className={`text-lg font-semibold ${severityBase.toneClass}`}>
                  {severityCopy.label}
                </p>
                <div className="flex items-center gap-1.5 mt-2" aria-hidden="true">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-2 flex-1 rounded-sm ${
                        severityBase.levelIndex >= step
                          ? step <= 1
                            ? 'bg-[#2b6cb0]'
                            : step === 2
                              ? 'bg-[#b45309]'
                              : 'bg-[#b42318]'
                          : 'bg-[#e5ebe3]'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-[#697a70] mt-1.5">{severityCopy.description}</p>
              </div>
            </div>

            <div className="text-xs text-[#4b5d52]">
              <span className="font-semibold text-[#16221b]">{t.results.affectedPartsLabel}: </span>
              {affectedPartsList.map((part) => t.parts[part]).join(' · ')}
              {result.regionContext ? (
                <>
                  {' '}
                  · <span className="font-semibold text-[#16221b]">{t.results.regionalContextPrefix}: </span>
                  {t.regions[result.regionContext].short}
                  {result.provinceContext ? ` (${result.provinceContext})` : ''}
                </>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Uncertain / Low-Confidence Advisory */}
      {(result.status === 'uncertain' || result.retakeSuggestions.length > 0) && (
        <section className="rounded-2xl border border-[#f2d39c] bg-[#fef3e2] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#92400e] font-semibold text-base">
            <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.results.retakeHeading}</span>
          </div>
          <p className="text-sm text-[#78350f] leading-relaxed">
            {result.imageQualityNote || t.results.retakeFallback}
          </p>
          {result.retakeSuggestions.length > 0 && (
            <ul className="space-y-1.5 text-sm text-[#78350f]">
              {result.retakeSuggestions.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          )}
          <div className="pt-2">
            <button
              type="button"
              onClick={onScanAnother}
              className="px-4 py-2 text-sm font-medium text-[#78350f] bg-white border border-[#e6be75] hover:bg-[#fffaf0] rounded-lg transition-colors cursor-pointer"
            >
              {t.results.retakeBtn}
            </button>
          </div>
        </section>
      )}

      {/* Detailed Findings Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#dce3da] rounded-2xl p-6">
          <h2 className="font-display text-xl font-semibold text-[#16221b] mb-3">
            {t.results.symptomsTitle}
          </h2>
          {result.visibleSymptoms.length > 0 ? (
            <ul className="space-y-2 text-sm text-[#4b5d52] leading-relaxed">
              {result.visibleSymptoms.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#697a70]">{t.results.symptomsEmpty}</p>
          )}
        </div>

        <div className="bg-white border border-[#dce3da] rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#16221b] mb-3">
              {t.results.causesTitle}
            </h2>
            {result.possibleCauses.length > 0 ? (
              <ul className="space-y-2 text-sm text-[#4b5d52] leading-relaxed">
                {result.possibleCauses.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#697a70]">{t.results.causesEmpty}</p>
            )}
          </div>
          {result.developmentAndTransmission && (
            <div className="pt-3 border-t border-[#dce3da]">
              <h3 className="text-sm font-semibold text-[#16221b] mb-1.5">
                {t.results.transmissionTitle}
              </h3>
              <p className="text-sm text-[#4b5d52] leading-relaxed">
                {result.developmentAndTransmission}
              </p>
            </div>
          )}
        </div>

        <div className="bg-white border border-[#dce3da] rounded-2xl p-6">
          <h2 className="font-display text-xl font-semibold text-[#16221b] mb-3">
            {t.results.treatmentsTitle}
          </h2>
          {result.treatments.length > 0 ? (
            <ol className="space-y-2 text-sm text-[#4b5d52] leading-relaxed list-decimal list-inside">
              {result.treatments.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-[#697a70]">{t.results.treatmentsEmpty}</p>
          )}
        </div>

        <div className="bg-white border border-[#dce3da] rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#16221b] mb-3">
              {t.results.preventionTitle}
            </h2>
            {result.prevention.length > 0 ? (
              <ul className="space-y-2 text-sm text-[#4b5d52] leading-relaxed">
                {result.prevention.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#697a70]">{t.results.preventionEmpty}</p>
            )}
          </div>
          {result.additionalCare && result.additionalCare.length > 0 && (
            <div className="pt-3 border-t border-[#dce3da]">
              <h3 className="text-sm font-semibold text-[#16221b] mb-2">
                {t.results.additionalCareTitle}
              </h3>
              <ul className="space-y-1.5 text-sm text-[#4b5d52]">
                {result.additionalCare.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Alternative Possible Diagnoses */}
      {result.alternativeDiagnoses && result.alternativeDiagnoses.length > 0 && (
        <section className="bg-white border border-[#dce3da] rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#16221b]">
              {t.results.alternativesTitle}
            </h2>
            <p className="text-xs text-[#4b5d52] mt-1">{t.results.alternativesSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.alternativeDiagnoses.map((alt, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#fafbf9] border border-[#dce3da] p-4 space-y-1.5"
              >
                <p className="text-[11px] font-medium text-[#697a70]">
                  {alt.likelihood === 'moderate'
                    ? t.results.likelihoodModerate
                    : t.results.likelihoodLow}
                </p>
                <h3 className="text-sm font-semibold text-[#16221b]">{alt.name}</h3>
                {alt.scientificName && (
                  <p className="text-xs italic text-[#697a70]">{alt.scientificName}</p>
                )}
                <p className="text-xs text-[#4b5d52] leading-relaxed">{alt.rationale}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Save Section */}
      <section className="bg-[#f2f5f1] border border-[#dce3da] rounded-2xl p-6 space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#16221b]">
              {t.results.saveSectionTitle}
            </h2>
            <p className="text-xs text-[#4b5d52] mt-1">
              {isSignedIn ? t.results.saveSignedInHint : t.results.saveGuestHint}
            </p>
          </div>
          {!isSignedIn && (
            <button
              type="button"
              onClick={() => void onSignIn()}
              className="self-start sm:self-auto px-4 py-2 text-xs font-medium text-[#16221b] bg-white border border-[#dce3da] hover:border-[#1f5b3f] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.results.signInGoogle}
            </button>
          )}
        </div>

        {!isSaved && (
          <>
            <textarea
              rows={2}
              maxLength={1000}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              aria-label={t.results.saveNotesPlaceholder}
              placeholder={t.results.saveNotesPlaceholder}
              className="w-full rounded-xl border border-[#dce3da] bg-white px-3.5 py-2.5 text-sm text-[#16221b] placeholder:text-[#697a70]/70 focus:border-[#1f5b3f] focus:outline-none resize-none"
            />
            {saveError && (
              <p role="alert" className="text-xs text-[#b42318]">
                {saveError}
              </p>
            )}
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void onSave(notes)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bookmark className="w-4 h-4" />}
              {t.results.saveWithNotesBtn}
            </button>
          </>
        )}
      </section>

      {/* References */}
      <footer className="border-t border-[#dce3da] pt-6 space-y-4">
        {result.references.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-[#16221b] mb-2">
              {t.results.referencesTitle}
            </h2>
            <ul className="space-y-1 text-xs text-[#4b5d52]">
              {result.references.map((ref, idx) => (
                <li key={idx}>• {ref}</li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-xs text-[#697a70] leading-relaxed">
          {t.results.disclaimerPrefix}: {t.diagnose.disclaimer}
          {result.imageQualityNote ? ` ${t.results.imageQualityPrefix}: ${result.imageQualityNote}` : ''}
        </p>
      </footer>
    </div>
  );
}
