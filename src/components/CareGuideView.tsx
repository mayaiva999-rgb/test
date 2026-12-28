import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import {
  BOTANICAL_IMAGES,
  DISEASE_CATALOG,
  VIETNAM_CROP_PROFILES,
} from '../data/diseaseCatalog';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  DiseaseCatalogEntry,
  PlantPart,
  VietnamCropProfile,
  VietnamRegionId,
} from '../types/diagnosis';
import {
  SEVERITY_META,
  filterCatalogEntries,
  filterCropProfiles,
  sanitizeExternalUrl,
} from '../utils/diagnosisUtils';
import { SafeSpecimenImage } from './SafeSpecimenImage';

const PART_FILTERS: (PlantPart | 'all')[] = [
  'all',
  'leaf',
  'stem',
  'trunk_bark',
  'root',
  'fruit',
  'flower',
  'whole_plant',
];

const CATEGORY_FILTERS: (DiseaseCatalogEntry['category'] | 'all')[] = [
  'all',
  'Fungal',
  'Oomycete',
  'Bacterial',
  'Viral',
  'Algal',
  'Abiotic',
  'Healthy Reference',
];

const REGION_FILTERS: (VietnamRegionId | 'all')[] = ['all', 'north', 'central', 'south'];

const GROUP_FILTERS: (VietnamCropProfile['group'] | 'all')[] = [
  'all',
  'commercial',
  'vegetable',
];

export function CareGuideView() {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'diseases' | 'crops'>('diseases');

  const [searchQuery, setSearchQuery] = useState('');
  const [partFilter, setPartFilter] = useState<PlantPart | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<DiseaseCatalogEntry['category'] | 'all'>(
    'all',
  );
  const [regionFilter, setRegionFilter] = useState<VietnamRegionId | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string>(DISEASE_CATALOG[0]?.id ?? '');

  const [cropSearchQuery, setCropSearchQuery] = useState('');
  const [cropGroupFilter, setCropGroupFilter] = useState<VietnamCropProfile['group'] | 'all'>(
    'all',
  );
  const [cropRegionFilter, setCropRegionFilter] = useState<VietnamRegionId | 'all'>('all');

  const filteredEntries = useMemo(
    () =>
      filterCatalogEntries(
        DISEASE_CATALOG,
        searchQuery,
        partFilter,
        categoryFilter,
        regionFilter,
      ),
    [searchQuery, partFilter, categoryFilter, regionFilter],
  );

  const filteredCrops = useMemo(
    () =>
      filterCropProfiles(
        VIETNAM_CROP_PROFILES,
        cropSearchQuery,
        cropGroupFilter,
        cropRegionFilter,
      ),
    [cropSearchQuery, cropGroupFilter, cropRegionFilter],
  );

  const jumpToDisease = (diseaseId: string) => {
    setActiveTab('diseases');
    setSearchQuery('');
    setPartFilter('all');
    setCategoryFilter('all');
    setRegionFilter('all');
    setExpandedId(diseaseId);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-10">
      {/* Header Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#1f5b3f] mb-2">{t.guide.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#16221b] mb-3">
            {t.guide.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4b5d52] leading-relaxed max-w-2xl">
            {t.guide.subtitle}
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#dce3da] bg-[#f2f5f1]">
            <SafeSpecimenImage
              src={BOTANICAL_IMAGES.rootStemCare}
              alt={t.guide.title}
              fallbackLabel={t.guide.kicker}
            />
          </div>
        </div>
      </section>

      {/* Primary View Switcher */}
      <div
        role="tablist"
        aria-label={t.guide.kicker}
        className="inline-flex items-center p-1 bg-[#f2f5f1] rounded-xl"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'diseases'}
          onClick={() => setActiveTab('diseases')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'diseases'
              ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
              : 'text-[#4b5d52] hover:text-[#16221b]'
          }`}
        >
          {t.guide.tabDiseases}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'crops'}
          onClick={() => setActiveTab('crops')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'crops'
              ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
              : 'text-[#4b5d52] hover:text-[#16221b]'
          }`}
        >
          {t.guide.tabCrops}
        </button>
      </div>

      {activeTab === 'diseases' ? (
        <>
          {/* Search & Segmented Filters */}
          <section className="bg-white border border-[#dce3da] rounded-2xl p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1 max-w-lg">
                <Search
                  className="w-4 h-4 text-[#697a70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={t.guide.searchPlaceholder}
                  placeholder={t.guide.searchPlaceholder}
                  className="w-full rounded-lg border border-[#dce3da] bg-[#fafbf9] pl-10 pr-4 py-2 text-sm text-[#16221b] placeholder:text-[#697a70]/70 focus:border-[#1f5b3f] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] rounded-lg">
                {REGION_FILTERS.map((reg) => {
                  const active = regionFilter === reg;
                  return (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => setRegionFilter(reg)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                          : 'text-[#4b5d52] hover:text-[#16221b]'
                      }`}
                    >
                      {reg === 'all' ? t.guide.allRegions : t.regions[reg].short}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] rounded-lg">
                {PART_FILTERS.map((part) => {
                  const active = partFilter === part;
                  return (
                    <button
                      key={part}
                      type="button"
                      onClick={() => setPartFilter(part)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                          : 'text-[#4b5d52] hover:text-[#16221b]'
                      }`}
                    >
                      {part === 'all' ? t.guide.allParts : t.parts[part]}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] rounded-lg">
                {CATEGORY_FILTERS.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                          : 'text-[#4b5d52] hover:text-[#16221b]'
                      }`}
                    >
                      {cat === 'all' ? t.categories.all : t.categories[cat]}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Disease Catalog List */}
          <section className="space-y-4">
            <p className="text-xs text-[#697a70] tabular-nums">
              {t.guide.showingCount(filteredEntries.length, DISEASE_CATALOG.length)}
            </p>

            {filteredEntries.length === 0 ? (
              <div className="bg-white border border-[#dce3da] rounded-2xl p-10 text-center">
                <h2 className="text-base font-semibold text-[#16221b] mb-2">
                  {t.guide.emptyTitle}
                </h2>
                <p className="text-sm text-[#4b5d52] mb-4">{t.guide.emptyBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setPartFilter('all');
                    setCategoryFilter('all');
                    setRegionFilter('all');
                  }}
                  className="px-4 py-2 text-sm font-medium text-[#1f5b3f] bg-[#e6efe9] hover:bg-[#d8e6dd] rounded-lg transition-colors cursor-pointer"
                >
                  {t.guide.resetFilters}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEntries.map((entry) => {
                  const isExpanded = expandedId === entry.id;
                  const severityTone = SEVERITY_META[entry.typicalSeverity].toneClass;
                  const severityLabel = t.severity[entry.typicalSeverity].label;
                  const primaryName = entry.commonName[language];
                  const secondaryName =
                    language === 'vi' ? entry.commonName.en : entry.commonName.vi;
                  const evidenceLabel =
                    entry.evidenceBasis === 'confirmed_scientific'
                      ? t.guide.confirmedScience
                      : t.guide.fieldReference;

                  return (
                    <article
                      key={entry.id}
                      className="bg-white border border-[#dce3da] rounded-2xl overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? '' : entry.id)}
                        className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#fafbf9] transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-4">
                          {entry.imagePath ? (
                            <div className="w-16 h-16 sm:w-20 sm:h-16 rounded-lg overflow-hidden shrink-0 border border-[#dce3da] bg-[#f2f5f1]">
                              <SafeSpecimenImage
                                src={entry.imagePath}
                                alt={primaryName}
                                fallbackLabel={primaryName}
                              />
                            </div>
                          ) : null}
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#697a70] mb-1">
                              <span>{t.categories[entry.category]}</span>
                              <span aria-hidden="true">·</span>
                              <span>{entry.affectedCrops[language].slice(0, 3).join(', ')}</span>
                              <span aria-hidden="true">·</span>
                              <span className={severityTone}>{severityLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{evidenceLabel}</span>
                            </div>
                            <h2 className="font-display text-xl font-semibold text-[#16221b]">
                              {primaryName}
                            </h2>
                            <p className="text-xs text-[#697a70] mt-0.5">
                              {secondaryName}
                              {entry.scientificName ? (
                                <>
                                  {' · '}
                                  <span className="italic">{entry.scientificName}</span>
                                </>
                              ) : null}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-center shrink-0 text-xs font-medium text-[#1f5b3f]">
                          <span>{isExpanded ? t.guide.hideGuide : t.guide.viewGuide}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[#dce3da] space-y-6">
                          <div className="space-y-2 max-w-3xl">
                            <p className="text-sm text-[#4b5d52] leading-relaxed">
                              {entry.summary[language]}
                            </p>
                            <p className="text-xs text-[#697a70]">
                              {entry.affectedParts.map((p) => t.parts[p]).join(' · ')}
                              {' · '}
                              {entry.regions.map((r) => t.regions[r].short).join(', ')}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h3 className="text-sm font-semibold text-[#16221b] mb-2">
                                {t.guide.symptoms}
                              </h3>
                              <ul className="space-y-1.5 text-sm text-[#4b5d52]">
                                {entry.symptoms[language].map((s, idx) => (
                                  <li key={idx}>• {s}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-4">
                              <div>
                                <h3 className="text-sm font-semibold text-[#16221b] mb-2">
                                  {t.guide.causes}
                                </h3>
                                <ul className="space-y-1.5 text-sm text-[#4b5d52]">
                                  {entry.causes[language].map((c, idx) => (
                                    <li key={idx}>• {c}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h3 className="text-sm font-semibold text-[#16221b] mb-1">
                                  {t.guide.transmission}
                                </h3>
                                <p className="text-sm text-[#4b5d52] leading-relaxed">
                                  {entry.transmission[language]}
                                </p>
                              </div>
                            </div>

                            <div>
                              <h3 className="text-sm font-semibold text-[#16221b] mb-2">
                                {t.guide.management}
                              </h3>
                              <ol className="space-y-1.5 text-sm text-[#4b5d52] list-decimal list-inside">
                                {entry.treatments[language].map((step, idx) => (
                                  <li key={idx}>{step}</li>
                                ))}
                              </ol>
                            </div>

                            <div>
                              <h3 className="text-sm font-semibold text-[#16221b] mb-2">
                                {t.guide.prevention}
                              </h3>
                              <ul className="space-y-1.5 text-sm text-[#4b5d52]">
                                {entry.prevention[language].map((p, idx) => (
                                  <li key={idx}>• {p}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-[#dce3da] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-4">
                              {entry.references.map((ref) => (
                                <a
                                  key={ref.label}
                                  href={sanitizeExternalUrl(ref.url)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1f5b3f] hover:underline"
                                >
                                  {ref.label}
                                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                </a>
                              ))}
                            </div>
                            <p className="text-xs text-[#697a70]">
                              {t.guide.datasetPrefix}: {entry.datasetSource}
                            </p>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      ) : (
        <>
          {/* Care by Species Filters */}
          <section className="bg-white border border-[#dce3da] rounded-2xl p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1 max-w-lg">
                <Search
                  className="w-4 h-4 text-[#697a70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={cropSearchQuery}
                  onChange={(e) => setCropSearchQuery(e.target.value)}
                  aria-label={t.guide.searchCropsPlaceholder}
                  placeholder={t.guide.searchCropsPlaceholder}
                  className="w-full rounded-lg border border-[#dce3da] bg-[#fafbf9] pl-10 pr-4 py-2 text-sm text-[#16221b] placeholder:text-[#697a70]/70 focus:border-[#1f5b3f] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] rounded-lg">
                {GROUP_FILTERS.map((group) => {
                  const active = cropGroupFilter === group;
                  const label =
                    group === 'all'
                      ? t.guide.allGroups
                      : group === 'commercial'
                        ? t.guide.commercialGroup
                        : t.guide.vegetableGroup;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setCropGroupFilter(group)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                          : 'text-[#4b5d52] hover:text-[#16221b]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] rounded-lg w-fit">
              {REGION_FILTERS.map((reg) => {
                const active = cropRegionFilter === reg;
                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setCropRegionFilter(reg)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                        : 'text-[#4b5d52] hover:text-[#16221b]'
                    }`}
                  >
                    {reg === 'all' ? t.guide.allRegions : t.regions[reg].short}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <p className="text-xs text-[#697a70] tabular-nums">
              {t.guide.showingCount(filteredCrops.length, VIETNAM_CROP_PROFILES.length)}
            </p>

            {filteredCrops.length === 0 ? (
              <div className="bg-white border border-[#dce3da] rounded-2xl p-10 text-center">
                <h2 className="text-base font-semibold text-[#16221b] mb-2">
                  {t.guide.emptyTitle}
                </h2>
                <p className="text-sm text-[#4b5d52] mb-4">{t.guide.emptyBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setCropSearchQuery('');
                    setCropGroupFilter('all');
                    setCropRegionFilter('all');
                  }}
                  className="px-4 py-2 text-sm font-medium text-[#1f5b3f] bg-[#e6efe9] hover:bg-[#d8e6dd] rounded-lg transition-colors cursor-pointer"
                >
                  {t.guide.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredCrops.map((crop) => {
                  const relatedDiseases = crop.keyDiseaseIds
                    .map((id) => DISEASE_CATALOG.find((d) => d.id === id))
                    .filter((d): d is DiseaseCatalogEntry => Boolean(d));
                  const groupLabel =
                    crop.group === 'commercial' ? t.guide.commercialGroup : t.guide.vegetableGroup;

                  return (
                    <article
                      key={crop.id}
                      className="bg-white border border-[#dce3da] rounded-2xl p-6 space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div>
                          <p className="text-xs text-[#697a70] mb-1">
                            {groupLabel} · {crop.regions.map((r) => t.regions[r].short).join(', ')}
                          </p>
                          <h2 className="font-display text-2xl font-semibold text-[#16221b]">
                            {crop.name[language]}
                          </h2>
                          <p className="text-xs italic text-[#697a70] mt-0.5">
                            {language === 'vi' ? crop.name.en : crop.name.vi} ·{' '}
                            {crop.scientificName}
                          </p>
                        </div>

                        <dl className="space-y-2.5 text-sm">
                          <div>
                            <dt className="font-semibold text-[#16221b] text-xs">
                              {t.guide.wateringLabel}
                            </dt>
                            <dd className="text-[#4b5d52] leading-relaxed">
                              {crop.watering[language]}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#16221b] text-xs">
                              {t.guide.fertilizationLabel}
                            </dt>
                            <dd className="text-[#4b5d52] leading-relaxed">
                              {crop.fertilization[language]}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#16221b] text-xs">
                              {t.guide.pruningLabel}
                            </dt>
                            <dd className="text-[#4b5d52] leading-relaxed">
                              {crop.pruning[language]}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-[#16221b] text-xs">
                              {t.guide.diseasePreventionLabel}
                            </dt>
                            <dd className="text-[#4b5d52] leading-relaxed">
                              {crop.diseasePrevention[language]}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {relatedDiseases.length > 0 && (
                        <div className="pt-3 border-t border-[#dce3da] space-y-2">
                          <p className="text-xs font-semibold text-[#16221b]">
                            {t.guide.commonDiseasesLabel}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {relatedDiseases.map((disease) => (
                              <button
                                key={disease.id}
                                type="button"
                                onClick={() => jumpToDisease(disease.id)}
                                className="text-xs font-medium text-[#1f5b3f] hover:underline cursor-pointer"
                              >
                                {disease.commonName[language]}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
