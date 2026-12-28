import { useMemo, useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import {
  BENCHMARK_PROFILES,
  TRAINING_PIPELINE_STEPS,
  type BenchmarkDatasetProfile,
} from '../data/diseaseCatalog';
import { useLanguage } from '../i18n/LanguageContext';
import { computeConfusionMetrics, sanitizeExternalUrl } from '../utils/diagnosisUtils';

export function MethodologyView() {
  const { language, t } = useLanguage();
  const [selectedProfileId, setSelectedProfileId] =
    useState<BenchmarkDatasetProfile['id']>('durian_vietnam');
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);

  const profile =
    BENCHMARK_PROFILES.find((item) => item.id === selectedProfileId) ?? BENCHMARK_PROFILES[0];

  const activeLabels = profile.labels[language];

  const metrics = useMemo(
    () => computeConfusionMetrics(profile.matrix, activeLabels),
    [profile.matrix, activeLabels],
  );

  const maxCell = useMemo(() => Math.max(...profile.matrix.flat(), 1), [profile.matrix]);

  const fmtPct = (v: number) => `${(v * 100).toFixed(1)}%`;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-12">
      <section className="max-w-3xl space-y-4">
        <p className="text-sm font-medium text-[#1f5b3f]">{t.methodology.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#16221b]">
          {t.methodology.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4b5d52] leading-relaxed">
          {t.methodology.subtitle}
        </p>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-[#f2f5f1] border border-[#dce3da] text-sm text-[#4b5d52]">
          <Info className="w-5 h-5 text-[#1f5b3f] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#16221b]">
              {t.methodology.noticeStrong}
            </strong>{' '}
            {t.methodology.noticeBody}
          </p>
        </div>
      </section>

      {/* 4-Stage Pipeline */}
      <section>
        <h2 className="font-display text-2xl font-semibold text-[#16221b] mb-6">
          {t.methodology.pipelineTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAINING_PIPELINE_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#dce3da] rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[#1f5b3f] mb-3">
                  {language === 'vi' ? `Giai đoạn ${step.number}` : `Stage ${step.number}`}
                </p>
                <h3 className="text-base font-semibold text-[#16221b] mb-2">
                  {step.title[language]}
                </h3>
                <p className="text-sm text-[#4b5d52] leading-relaxed">
                  {step.description[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Split Bar + Evaluation Metrics */}
      <section className="bg-white border border-[#dce3da] rounded-2xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.methodology.benchmarkKicker}</p>
            <h2 className="font-display text-2xl font-semibold text-[#16221b]">
              {profile.title[language]}
            </h2>
            <p className="text-sm text-[#4b5d52] mt-1">{profile.subtitle[language]}</p>
          </div>

          <div
            role="tablist"
            aria-label={t.methodology.benchmarkKicker}
            className="inline-flex flex-wrap items-center p-1 bg-[#f2f5f1] rounded-lg self-start gap-1"
          >
            {BENCHMARK_PROFILES.map((item) => {
              const active = item.id === selectedProfileId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedProfileId(item.id);
                    setHoveredCell(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#1f5b3f] shadow-xs font-semibold'
                      : 'text-[#4b5d52] hover:text-[#16221b]'
                  }`}
                >
                  {item.tabLabel[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notice about illustrative metrics */}
        <p className="text-xs text-[#697a70] bg-[#fafbf9] border border-[#dce3da] rounded-lg px-4 py-2.5 leading-relaxed">
          {t.methodology.transparencyPrefix} {profile.sourceNote[language]}{' '}
          {t.methodology.transparencySuffix}
        </p>

        {/* Top Computed KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-2 border-t border-[#dce3da]">
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.methodology.accuracyLabel}</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#16221b] tabular-nums">
              {fmtPct(metrics.accuracy)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.methodology.f1Label}</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#16221b] tabular-nums">
              {fmtPct(metrics.macroF1)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.methodology.samplesLabel}</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#16221b] tabular-nums">
              {metrics.totalSamples}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#697a70] mb-1">{t.methodology.splitLabel}</p>
            <p className="font-mono text-lg sm:text-xl font-semibold text-[#16221b] tabular-nums mt-1.5">
              {profile.split.train}% / {profile.split.validation}% / {profile.split.test}%
            </p>
          </div>
        </div>

        {/* Confusion Matrix + Per-Class Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#16221b]">{t.methodology.matrixTitle}</h3>
              <span className="text-xs text-[#697a70]">{t.methodology.matrixHint}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-1 text-xs">
                <thead>
                  <tr>
                    <th className="text-left font-medium text-[#697a70] p-1.5 w-28">
                      {t.methodology.actualPred}
                    </th>
                    {activeLabels.map((label) => (
                      <th
                        key={label}
                        className="font-medium text-[#4b5d52] p-1.5 text-center whitespace-nowrap"
                      >
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {profile.matrix.map((row, rIdx) => (
                    <tr key={activeLabels[rIdx]}>
                      <th className="text-left font-medium text-[#4b5d52] p-1.5 whitespace-nowrap">
                        {activeLabels[rIdx]}
                      </th>
                      {row.map((val, cIdx) => {
                        const isDiag = rIdx === cIdx;
                        const intensity = val / maxCell;
                        const isHovered = hoveredCell?.row === rIdx && hoveredCell?.col === cIdx;
                        const bgColor = isDiag
                          ? `rgba(31, 91, 63, ${0.18 + intensity * 0.72})`
                          : val > 0
                            ? `rgba(180, 83, 9, ${Math.min(0.65, 0.08 + intensity * 0.9)})`
                            : '#f2f5f1';
                        const textColor = isDiag && intensity > 0.45 ? '#ffffff' : '#16221b';

                        return (
                          <td
                            key={cIdx}
                            onMouseEnter={() => setHoveredCell({ row: rIdx, col: cIdx })}
                            onMouseLeave={() => setHoveredCell(null)}
                            className={`rounded-md p-2.5 text-center font-mono font-semibold tabular-nums transition-transform ${
                              isHovered ? 'ring-2 ring-[#16221b]' : ''
                            }`}
                            style={{ backgroundColor: bgColor, color: textColor }}
                            title={t.methodology.hoverDetail(
                              activeLabels[rIdx],
                              activeLabels[cIdx],
                              val,
                            )}
                          >
                            {val}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-[#697a70] min-h-[1.25rem]">
              {hoveredCell
                ? t.methodology.hoverDetail(
                    activeLabels[hoveredCell.row],
                    activeLabels[hoveredCell.col],
                    profile.matrix[hoveredCell.row][hoveredCell.col],
                  )
                : t.methodology.hoverPrompt}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-sm font-semibold text-[#16221b]">{t.methodology.perClassTitle}</h3>
            <div className="overflow-x-auto border border-[#dce3da] rounded-xl">
              <table className="w-full text-sm">
                <thead className="bg-[#f2f5f1] text-xs text-[#4b5d52]">
                  <tr>
                    <th className="text-left font-medium px-4 py-2.5">{t.methodology.colClass}</th>
                    <th className="text-right font-medium px-3 py-2.5">
                      {t.methodology.colPrecision}
                    </th>
                    <th className="text-right font-medium px-3 py-2.5">
                      {t.methodology.colRecall}
                    </th>
                    <th className="text-right font-medium px-3 py-2.5">{t.methodology.colF1}</th>
                    <th className="text-right font-medium px-4 py-2.5">
                      {t.methodology.colSupport}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce3da]">
                  {metrics.perClass.map((row) => (
                    <tr key={row.label} className="hover:bg-[#fafbf9]">
                      <td className="px-4 py-2.5 font-medium text-[#16221b] whitespace-nowrap">
                        {row.label}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#4b5d52]">
                        {fmtPct(row.precision)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#4b5d52]">
                        {fmtPct(row.recall)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-semibold tabular-nums text-[#16221b]">
                        {fmtPct(row.f1)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#697a70]">
                        {row.support}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-semibold text-[#16221b] mb-1.5">
                {t.methodology.augmentationsTitle}
              </h4>
              <p className="text-xs text-[#4b5d52] leading-relaxed">
                {profile.augmentations[language].join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vietnam Durian Dataset Focus */}
      <section className="rounded-2xl border border-[#c2dacb] bg-[#e6efe9]/60 p-6 space-y-2">
        <h2 className="font-display text-xl font-semibold text-[#16221b]">
          {t.methodology.durianNoteTitle}
        </h2>
        <p className="text-sm text-[#314438] leading-relaxed max-w-4xl">
          {t.methodology.durianNoteBody}
        </p>
      </section>

      {/* Primary Datasets & Knowledge Sources */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#f2f5f1] border border-[#dce3da] rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#16221b]">
            {t.methodology.datasetsTitle}
          </h2>
          <ul className="space-y-3 text-sm text-[#4b5d52]">
            <li>
              <a
                href={sanitizeExternalUrl('https://plantvillage.psu.edu/')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1f5b3f] hover:underline"
              >
                PlantVillage <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              —{' '}
              {language === 'vi'
                ? 'Kho ảnh lá cây khỏe mạnh và nhiễm bệnh chuẩn hóa phục vụ làm nền đối chứng.'
                : 'Curated open-access corpus of healthy and diseased crop leaf imagery used as a controlled baseline.'}
            </li>
            <li>
              <a
                href={sanitizeExternalUrl('https://github.com/pratikkayal/PlantDoc-Dataset')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1f5b3f] hover:underline"
              >
                PlantDoc <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              —{' '}
              {language === 'vi'
                ? 'Bộ dữ liệu ảnh chụp ngoài thực địa đa dạng nền đất, góc chụp và ánh sáng nhằm kiểm tra khả năng tổng quát hóa.'
                : 'In-field real-world plant disease dataset captured under varied backgrounds, angles, and lighting to audit generalization.'}
            </li>
            <li>
              <span className="font-semibold text-[#16221b]">
                {language === 'vi'
                  ? 'Bộ dữ liệu lá sầu riêng & vườn cây Việt Nam'
                  : 'Vietnam Durian & Orchard Research Datasets'}
              </span>{' '}
              —{' '}
              {language === 'vi'
                ? 'Các tập ảnh nghiên cứu phản ánh bệnh cháy lá, đốm rong, thán thư và điều kiện ánh sáng tán vườn nhiệt đới Việt Nam.'
                : 'Peer-reviewed orchard datasets representing healthy leaves and major foliar disorders under Vietnamese tropical lighting.'}
            </li>
          </ul>
        </div>

        <div className="bg-[#f2f5f1] border border-[#dce3da] rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#16221b]">
            {t.methodology.authoritiesTitle}
          </h2>
          <ul className="space-y-3 text-sm text-[#4b5d52]">
            <li>
              <a
                href={sanitizeExternalUrl('https://ppri.org.vn/')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1f5b3f] hover:underline"
              >
                {language === 'vi'
                  ? 'Viện Bảo vệ Thực vật (PPRI)'
                  : 'Plant Protection Research Institute (PPRI)'}{' '}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              —{' '}
              {language === 'vi'
                ? 'Nghiên cứu chuyên sâu về tác nhân gây bệnh và dịch hại cây trồng tại Việt Nam.'
                : 'Vietnam’s national institute for plant pathology research and field pest management.'}
            </li>
            <li>
              <a
                href={sanitizeExternalUrl('https://www.ppd.gov.vn/')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1f5b3f] hover:underline"
              >
                {language === 'vi'
                  ? 'Cục Bảo vệ Thực vật (PPD)'
                  : 'Plant Protection Department (PPD)'}{' '}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              —{' '}
              {language === 'vi'
                ? 'Hướng dẫn quản lý dịch hại, danh mục thuốc BVTV được phép và khuyến cáo theo vùng sinh thái.'
                : 'Official regulatory guidance, approved pesticide lists, and regional outbreak advisories.'}
            </li>
            <li>
              <a
                href={sanitizeExternalUrl('https://www.fao.org/plant-production-protection/en/')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1f5b3f] hover:underline"
              >
                FAO Plant Production &amp; Protection{' '}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              &amp;{' '}
              <a
                href={sanitizeExternalUrl('https://plantwiseplusknowledgebank.org/')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1f5b3f] hover:underline"
              >
                CABI PlantwisePlus <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>{' '}
              —{' '}
              {language === 'vi'
                ? 'Chuẩn mực IPM quốc tế, sinh học tác nhân gây bệnh và khuyến cáo canh tác bền vững.'
                : 'Global IPM standards, pathogen biology factsheets, and sustainable management practices.'}
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
