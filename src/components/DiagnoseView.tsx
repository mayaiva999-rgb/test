import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, Camera, Loader2, Plus, UploadCloud, X } from 'lucide-react';
import { SAMPLE_SPECIMENS } from '../data/diseaseCatalog';
import { VIETNAM_REGIONS, getProvincesForRegion } from '../data/vietnamRegions';
import { useLanguage } from '../i18n/LanguageContext';
import type { PlantPart, SampleSpecimen, VietnamRegionId } from '../types/diagnosis';
import { MAX_IMAGES_PER_SCAN, validateImageFile } from '../utils/diagnosisUtils';
import { SafeSpecimenImage } from './SafeSpecimenImage';

export interface UploadedSpecimenImage {
  id: string;
  dataUrl: string;
  mimeType: string;
  name: string;
  sampleImagePath?: string;
}

interface DiagnoseViewProps {
  initialSpecimen: SampleSpecimen | null;
  onClearInitialSpecimen: () => void;
  isAnalyzing: boolean;
  analysisError: string | null;
  onAnalyze: (payload: {
    images: UploadedSpecimenImage[];
    plantPart: PlantPart;
    region: VietnamRegionId | '';
    province: string;
    weatherNote: string;
    userNotes: string;
    sampleImagePath?: string;
  }) => Promise<void>;
}

const PLANT_PARTS: PlantPart[] = [
  'leaf',
  'stem',
  'trunk_bark',
  'root',
  'fruit',
  'flower',
  'whole_plant',
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('READ_FAILED'));
    reader.readAsDataURL(file);
  });
}

async function fetchSampleAsDataUrl(path: string): Promise<{ dataUrl: string; mimeType: string }> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error('SAMPLE_LOAD_FAILED');
  }
  const blob = await response.blob();
  const mimeType =
    blob.type && ['image/jpeg', 'image/png', 'image/webp'].includes(blob.type)
      ? blob.type
      : 'image/jpeg';
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('SAMPLE_LOAD_FAILED'));
    reader.readAsDataURL(blob);
  });
  return { dataUrl, mimeType };
}

export function DiagnoseView({
  initialSpecimen,
  onClearInitialSpecimen,
  isAnalyzing,
  analysisError,
  onAnalyze,
}: DiagnoseViewProps) {
  const { language, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [images, setImages] = useState<UploadedSpecimenImage[]>([]);
  const [plantPart, setPlantPart] = useState<PlantPart>('leaf');
  const [region, setRegion] = useState<VietnamRegionId | ''>('');
  const [province, setProvince] = useState('');
  const [weatherNote, setWeatherNote] = useState('');
  const [userNotes, setUserNotes] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isLoadingSample, setIsLoadingSample] = useState(false);

  const provinces = getProvincesForRegion(region);

  const translateValidationCode = useCallback(
    (code: string) => {
      if (code === 'INVALID_TYPE') return t.diagnose.errors.invalidType;
      if (code === 'EMPTY_FILE') return t.diagnose.errors.emptyFile;
      if (code === 'TOO_LARGE') return t.diagnose.errors.fileTooLarge;
      if (code === 'SAMPLE_LOAD_FAILED') return t.diagnose.errors.sampleLoadFailed;
      return t.diagnose.errors.readFailed;
    },
    [t.diagnose.errors],
  );

  const loadSpecimen = useCallback(
    async (specimen: SampleSpecimen) => {
      setLocalError(null);
      setIsLoadingSample(true);
      try {
        const { dataUrl, mimeType } = await fetchSampleAsDataUrl(specimen.imagePath);
        const item: UploadedSpecimenImage = {
          id: `${specimen.id}-${Date.now()}`,
          dataUrl,
          mimeType,
          name: specimen.title[language],
          sampleImagePath: specimen.imagePath,
        };
        setImages([item]);
        setPlantPart(specimen.plantPart);
      } catch (err) {
        const code = err instanceof Error ? err.message : 'SAMPLE_LOAD_FAILED';
        setLocalError(translateValidationCode(code));
      } finally {
        setIsLoadingSample(false);
      }
    },
    [language, translateValidationCode],
  );

  useEffect(() => {
    if (initialSpecimen) {
      void loadSpecimen(initialSpecimen);
      onClearInitialSpecimen();
    }
  }, [initialSpecimen, loadSpecimen, onClearInitialSpecimen]);

  const handleSelectedFiles = async (fileList: FileList | File[]) => {
    setLocalError(null);
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const remaining = MAX_IMAGES_PER_SCAN - images.length;
    if (remaining <= 0) {
      setLocalError(t.diagnose.errors.maxImages(MAX_IMAGES_PER_SCAN));
      return;
    }

    const toProcess = incoming.slice(0, remaining);
    if (incoming.length > remaining) {
      setLocalError(t.diagnose.errors.maxImages(MAX_IMAGES_PER_SCAN));
    }

    const added: UploadedSpecimenImage[] = [];
    for (const file of toProcess) {
      const code = validateImageFile(file);
      if (code) {
        setLocalError(translateValidationCode(code));
        continue;
      }
      try {
        const dataUrl = await fileToDataUrl(file);
        added.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          dataUrl,
          mimeType: file.type,
          name: file.name,
        });
      } catch {
        setLocalError(t.diagnose.errors.readFailed);
      }
    }

    if (added.length > 0) {
      setImages((prev) => [...prev, ...added].slice(0, MAX_IMAGES_PER_SCAN));
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files?.length) {
      void handleSelectedFiles(event.dataTransfer.files);
    }
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((item) => item.id !== id));
    setLocalError(null);
  };

  const handleClearAll = () => {
    setImages([]);
    setLocalError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (images.length === 0) {
      setLocalError(t.diagnose.errors.noImage);
      return;
    }
    setLocalError(null);
    await onAnalyze({
      images,
      plantPart,
      region,
      province,
      weatherNote,
      userNotes,
      sampleImagePath: images[0]?.sampleImagePath,
    });
  };

  const displayedError = localError || analysisError;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-12">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#1f5b3f] mb-2">{t.diagnose.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#16221b] mb-3">
          {t.diagnose.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4b5d52] leading-relaxed">
          {t.diagnose.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Multi-Image Upload / Preview Stage */}
        <div className="lg:col-span-7 space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            aria-label={t.diagnose.chooseImages}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.length) void handleSelectedFiles(e.target.files);
            }}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            aria-label={t.diagnose.useCamera}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.length) void handleSelectedFiles(e.target.files);
            }}
          />

          {images.length === 0 ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-10 sm:p-14 text-center transition-colors ${
                isDragging
                  ? 'border-[#1f5b3f] bg-[#e6efe9]/60'
                  : 'border-[#c4d0c0] bg-white hover:border-[#1f5b3f]'
              }`}
            >
              <UploadCloud className="w-10 h-10 text-[#1f5b3f] mx-auto mb-4" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-[#16221b] mb-2">
                {isLoadingSample ? t.diagnose.dropLoading : t.diagnose.dropTitle}
              </h2>
              <p className="text-sm text-[#4b5d52] mb-6 max-w-md mx-auto">
                {t.diagnose.dropHint}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" aria-hidden="true" />
                  {t.diagnose.chooseImages}
                </button>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#16221b] bg-[#f2f5f1] hover:bg-[#e6efe9] border border-[#dce3da] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  {t.diagnose.useCamera}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#dce3da] rounded-2xl overflow-hidden">
              <div className="relative p-4">
                <div
                  className={`grid gap-3 ${
                    images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                  }`}
                >
                  {images.map((item) => (
                    <div
                      key={item.id}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#dce3da] bg-[#f2f5f1]"
                    >
                      <img
                        src={item.dataUrl}
                        alt={item.name}
                        className="w-full h-full object-contain bg-[#f2f5f1]"
                      />
                      <button
                        type="button"
                        disabled={isAnalyzing}
                        aria-label={t.diagnose.removeImageAria(item.name)}
                        onClick={() => handleRemoveImage(item.id)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 border border-[#dce3da] text-[#16221b] hover:text-[#b42318] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}

                  {images.length < MAX_IMAGES_PER_SCAN && (
                    <button
                      type="button"
                      disabled={isAnalyzing}
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-[4/3] rounded-xl border border-dashed border-[#c4d0c0] hover:border-[#1f5b3f] bg-[#fafbf9] hover:bg-[#f2f5f1] flex flex-col items-center justify-center gap-1.5 text-sm font-medium text-[#4b5d52] hover:text-[#1f5b3f] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Plus className="w-5 h-5" aria-hidden="true" />
                      <span>{t.diagnose.addMoreImages}</span>
                    </button>
                  )}
                </div>

                {isAnalyzing && (
                  <div className="absolute inset-0 bg-[#16221b]/65 backdrop-blur-[2px] flex flex-col items-center justify-center text-white p-6 text-center">
                    <Loader2 className="w-8 h-8 animate-spin mb-3" aria-hidden="true" />
                    <p className="text-base font-semibold mb-1">{t.diagnose.analyzingTitle}</p>
                    <p className="text-xs text-white/80 max-w-xs">{t.diagnose.analyzingSubtitle}</p>
                  </div>
                )}
              </div>

              <div className="px-5 py-3.5 border-t border-[#dce3da] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#4b5d52] tabular-nums">
                  {t.diagnose.imagesCount(images.length, MAX_IMAGES_PER_SCAN)} · {t.parts[plantPart]}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isAnalyzing || images.length >= MAX_IMAGES_PER_SCAN}
                    onClick={() => cameraInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4b5d52] hover:text-[#16221b] hover:bg-[#f2f5f1] rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.diagnose.useCamera}
                  </button>
                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleClearAll}
                    className="px-2.5 py-1.5 text-xs font-medium text-[#b42318] hover:bg-[#fdeceb] rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {t.diagnose.clearAll}
                  </button>
                </div>
              </div>
            </div>
          )}

          {displayedError && (
            <div
              role="alert"
              className="flex items-start gap-3 p-4 rounded-xl bg-[#fdeceb] border border-[#f5c6c2] text-[#912018]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm leading-relaxed">{displayedError}</div>
            </div>
          )}
        </div>

        {/* Right: Parameters, Vietnam Region Context & Submit */}
        <div className="lg:col-span-5 bg-white border border-[#dce3da] rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#16221b] mb-2">
              {t.diagnose.plantPartLabel}
            </label>
            <div
              role="radiogroup"
              aria-label={t.diagnose.plantPartLabel}
              className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-1 bg-[#f2f5f1] rounded-xl"
            >
              {PLANT_PARTS.map((part) => {
                const active = plantPart === part;
                return (
                  <button
                    key={part}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPlantPart(part)}
                    className={`px-2.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                        : 'text-[#4b5d52] hover:text-[#16221b]'
                    }`}
                  >
                    {t.parts[part]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vietnam Region & Environmental Context */}
          <div className="space-y-3 pt-3 border-t border-[#dce3da]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="vn-region"
                  className="block text-xs font-semibold text-[#16221b] mb-1"
                >
                  {t.diagnose.regionLabel}
                </label>
                <select
                  id="vn-region"
                  value={region}
                  onChange={(e) => {
                    const next = e.target.value as VietnamRegionId | '';
                    setRegion(next);
                    setProvince('');
                  }}
                  className="w-full rounded-lg border border-[#dce3da] bg-[#fafbf9] px-3 py-2 text-xs text-[#16221b] focus:border-[#1f5b3f] focus:outline-none"
                >
                  <option value="">{t.diagnose.regionNone}</option>
                  {VIETNAM_REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vn-province"
                  className="block text-xs font-semibold text-[#16221b] mb-1"
                >
                  {t.diagnose.provinceLabel}
                </label>
                <select
                  id="vn-province"
                  value={province}
                  disabled={!region}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full rounded-lg border border-[#dce3da] bg-[#fafbf9] px-3 py-2 text-xs text-[#16221b] disabled:opacity-50 focus:border-[#1f5b3f] focus:outline-none"
                >
                  <option value="">{t.diagnose.provinceNone}</option>
                  {provinces.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {region && (
              <p className="text-xs text-[#4b5d52] bg-[#f2f5f1] rounded-lg px-3 py-2 leading-relaxed">
                {VIETNAM_REGIONS.find((r) => r.id === region)?.seasonalRisk[language]}
              </p>
            )}

            <div>
              <label
                htmlFor="weather-note"
                className="block text-xs font-semibold text-[#16221b] mb-1"
              >
                {t.diagnose.weatherNoteLabel}
              </label>
              <input
                id="weather-note"
                type="text"
                maxLength={260}
                value={weatherNote}
                onChange={(e) => setWeatherNote(e.target.value)}
                placeholder={t.diagnose.weatherNotePlaceholder}
                className="w-full rounded-lg border border-[#dce3da] bg-[#fafbf9] px-3 py-2 text-xs text-[#16221b] placeholder:text-[#697a70]/70 focus:border-[#1f5b3f] focus:outline-none"
              />
            </div>

            <p className="text-[11px] text-[#697a70] leading-relaxed">
              {t.diagnose.regionDisclaimer}
            </p>
          </div>

          <div>
            <label
              htmlFor="grower-notes"
              className="block text-sm font-semibold text-[#16221b] mb-1"
            >
              {t.diagnose.notesLabel}
            </label>
            <p className="text-xs text-[#697a70] mb-1.5">{t.diagnose.notesHint}</p>
            <textarea
              id="grower-notes"
              rows={2}
              maxLength={500}
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
              placeholder={t.diagnose.notesPlaceholder}
              className="w-full rounded-xl border border-[#dce3da] bg-[#fafbf9] px-3.5 py-2 text-sm text-[#16221b] placeholder:text-[#697a70]/70 focus:border-[#1f5b3f] focus:outline-none resize-none"
            />
            <p className="text-[11px] text-[#697a70] mt-1 text-right tabular-nums">
              {userNotes.length}/500
            </p>
          </div>

          <div className="pt-2 border-t border-[#dce3da] space-y-3">
            <button
              type="submit"
              disabled={images.length === 0 || isAnalyzing}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] disabled:bg-[#c4d0c0] disabled:text-[#4b5d52] disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  {t.diagnose.analyzingBtn}
                </>
              ) : (
                t.diagnose.analyzeBtn
              )}
            </button>
            <p className="text-xs text-[#697a70] leading-relaxed">{t.diagnose.disclaimer}</p>
          </div>

          <div className="pt-3 border-t border-[#dce3da]">
            <h3 className="text-xs font-semibold text-[#16221b] mb-1.5">
              {t.diagnose.checklistTitle}
            </h3>
            <ul className="space-y-1 text-xs text-[#4b5d52]">
              {t.diagnose.checklist.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          </div>
        </div>
      </form>

      {/* Reference Specimens */}
      <section className="pt-6 border-t border-[#dce3da]">
        <h2 className="font-display text-xl font-semibold text-[#16221b] mb-1.5">
          {t.diagnose.samplesHeading}
        </h2>
        <p className="text-sm text-[#4b5d52] mb-5">{t.diagnose.samplesDesc}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SAMPLE_SPECIMENS.map((specimen) => (
            <button
              key={specimen.id}
              type="button"
              disabled={isAnalyzing || isLoadingSample}
              onClick={() => void loadSpecimen(specimen)}
              className="text-left rounded-xl overflow-hidden border border-[#dce3da] hover:border-[#1f5b3f] bg-white transition-colors cursor-pointer disabled:opacity-60"
            >
              <div className="aspect-[4/3] w-full bg-[#f2f5f1]">
                <SafeSpecimenImage
                  src={specimen.imagePath}
                  alt={specimen.title[language]}
                  fallbackLabel={specimen.title[language]}
                />
              </div>
              <div className="p-3.5">
                <p className="text-[11px] text-[#697a70] mb-0.5">
                  {specimen.species} · {t.parts[specimen.plantPart]}
                </p>
                <p className="text-sm font-medium text-[#16221b]">
                  {specimen.title[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
