import { ArrowRight, BookOpen, Compass, History, Microscope, ShieldCheck } from 'lucide-react';
import { BOTANICAL_IMAGES, SAMPLE_SPECIMENS, VIETNAM_CROP_PROFILES } from '../data/diseaseCatalog';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppView, SampleSpecimen } from '../types/diagnosis';
import { SafeSpecimenImage } from './SafeSpecimenImage';

interface HomeViewProps {
  historyCount: number;
  onNavigate: (view: AppView) => void;
  onTrySpecimen: (specimen: SampleSpecimen) => void;
}

export function HomeView({ historyCount, onNavigate, onTrySpecimen }: HomeViewProps) {
  const { language, t } = useLanguage();
  const commercialCrops = VIETNAM_CROP_PROFILES.filter((c) => c.group === 'commercial');
  const vegetableCrops = VIETNAM_CROP_PROFILES.filter((c) => c.group === 'vegetable');

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Split Section */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#1f5b3f] mb-4">{t.home.kicker}</p>
            <h1
              className="font-display font-semibold tracking-tight text-[#16221b] leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.45rem)' }}
            >
              {t.home.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#4b5d52] leading-relaxed max-w-xl mb-8">
              {t.home.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('diagnose')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.home.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#16221b] hover:text-[#1f5b3f] border border-[#dce3da] hover:border-[#1f5b3f] bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.home.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[300px] sm:h-[380px] lg:h-full lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#dce3da] bg-[#f2f5f1]">
              <SafeSpecimenImage
                src={BOTANICAL_IMAGES.heroSpecimen}
                alt={language === 'vi' ? 'Lá và quả cà chua xanh trên bàn kiểm định thực vật' : 'Fresh green tomato leaves and fruit resting on a white laboratory table'}
                fallbackLabel={t.appName}
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-10 pt-8 border-t border-[#dce3da] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.home.statOrgansLabel}</p>
            <p className="text-base font-semibold text-[#16221b]">{t.home.statOrgansValue}</p>
          </div>
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.home.statRefsLabel}</p>
            <p className="text-base font-semibold text-[#16221b]">{t.home.statRefsValue}</p>
          </div>
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.home.statPolicyLabel}</p>
            <p className="text-base font-semibold text-[#16221b]">{t.home.statPolicyValue}</p>
          </div>
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.home.statSavedLabel}</p>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-base font-semibold text-[#1f5b3f] hover:underline tabular-nums cursor-pointer"
            >
              {t.home.statSavedValue(historyCount)}
            </button>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#16221b]">
            {t.home.capHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#4b5d52] mt-2 max-w-2xl">
            {t.home.capSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 bg-white border border-[#dce3da] rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#1f5b3f] mb-4">
                <Microscope className="w-4 h-4" aria-hidden="true" />
                <span>{t.home.cap1Label}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#16221b] mb-3">
                {t.home.cap1Title}
              </h3>
              <p className="text-sm sm:text-base text-[#4b5d52] leading-relaxed mb-6">
                {t.home.cap1Body}
              </p>
            </div>
            <p className="text-xs text-[#697a70]">{t.home.cap1Meta}</p>
          </div>

          <div className="md:col-span-5 bg-[#f2f5f1] border border-[#dce3da] rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#1f5b3f] mb-4">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{t.home.cap2Label}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#16221b] mb-3">
                {t.home.cap2Title}
              </h3>
              <p className="text-sm text-[#4b5d52] leading-relaxed mb-6">{t.home.cap2Body}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('methodology')}
              className="self-start text-sm font-medium text-[#1f5b3f] hover:underline cursor-pointer"
            >
              {t.home.cap2Link}
            </button>
          </div>

          <div className="md:col-span-5 bg-[#f2f5f1] border border-[#dce3da] rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#1f5b3f] mb-4">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{t.home.cap3Label}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#16221b] mb-3">
                {t.home.cap3Title}
              </h3>
              <p className="text-sm text-[#4b5d52] leading-relaxed">{t.home.cap3Body}</p>
            </div>
          </div>

          <div className="md:col-span-7 bg-white border border-[#dce3da] rounded-2xl p-7 flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-full sm:w-48 h-40 rounded-xl overflow-hidden shrink-0 border border-[#dce3da] bg-[#f2f5f1]">
              <SafeSpecimenImage
                src={BOTANICAL_IMAGES.rootStemCare}
                alt={language === 'vi' ? 'Cây giống và rễ cây khỏe mạnh' : 'Healthy seedlings and rinsed white roots'}
                fallbackLabel={t.home.cap4Label}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#1f5b3f] mb-3">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>{t.home.cap4Label}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#16221b] mb-2">
                {t.home.cap4Title}
              </h3>
              <p className="text-sm text-[#4b5d52] leading-relaxed mb-4">{t.home.cap4Body}</p>
              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="text-sm font-medium text-[#1f5b3f] hover:underline cursor-pointer"
              >
                {t.home.cap4Link}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Try Vietnam & Reference Specimens */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#16221b]">
              {t.home.samplesTitle}
            </h2>
            <p className="text-sm text-[#4b5d52] mt-1.5">{t.home.samplesSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('diagnose')}
            className="text-sm font-medium text-[#1f5b3f] hover:underline self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            {t.home.samplesUploadLink}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SAMPLE_SPECIMENS.map((specimen) => (
            <button
              key={specimen.id}
              type="button"
              onClick={() => onTrySpecimen(specimen)}
              className="group text-left bg-white border border-[#dce3da] hover:border-[#1f5b3f] rounded-xl overflow-hidden transition-colors cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2f5f1]">
                <SafeSpecimenImage
                  src={specimen.imagePath}
                  alt={specimen.title[language]}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel={specimen.title[language]}
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-[#697a70] mb-1">
                  {specimen.species} · {t.parts[specimen.plantPart]}
                </p>
                <h3 className="text-sm font-semibold text-[#16221b] group-hover:text-[#1f5b3f] transition-colors mb-1.5">
                  {specimen.title[language]}
                </h3>
                <p className="text-xs text-[#4b5d52] leading-relaxed">
                  {specimen.description[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Vietnam Crop Directory Summary */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="bg-[#f2f5f1] border border-[#dce3da] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#16221b]">
                {t.home.vietnamCropsTitle}
              </h2>
              <p className="text-sm text-[#4b5d52] mt-1 max-w-2xl">
                {t.home.vietnamCropsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1f5b3f] hover:underline self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              <History className="w-4 h-4 hidden" aria-hidden="true" />
              {t.home.vietnamCropsAction}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#dce3da]">
            <div>
              <h3 className="text-xs font-semibold text-[#1f5b3f] mb-2">
                {t.home.commercialLabel} ({commercialCrops.length})
              </h3>
              <p className="text-sm text-[#4b5d52] leading-relaxed">
                {commercialCrops.map((c) => c.name[language]).join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#1f5b3f] mb-2">
                {t.home.vegetableLabel} ({vegetableCrops.length})
              </h3>
              <p className="text-sm text-[#4b5d52] leading-relaxed">
                {vegetableCrops.map((c) => c.name[language]).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
