import { useLanguage } from '../i18n/LanguageContext';
import type { AppView } from '../types/diagnosis';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#dce3da] bg-white mt-12 print:hidden">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-md">
          <p className="font-display text-lg font-semibold text-[#16221b]">{t.appName}</p>
          <p className="text-xs text-[#697a70] leading-relaxed">{t.footer.tagline}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-[#4b5d52]"
        >
          <button
            type="button"
            onClick={() => onNavigate('diagnose')}
            className="hover:text-[#1f5b3f] transition-colors cursor-pointer"
          >
            {t.nav.diagnose}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="hover:text-[#1f5b3f] transition-colors cursor-pointer"
          >
            {t.nav.guide}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('methodology')}
            className="hover:text-[#1f5b3f] transition-colors cursor-pointer"
          >
            {t.nav.methodology}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="hover:text-[#1f5b3f] transition-colors cursor-pointer"
          >
            {t.nav.history}
          </button>
        </nav>
      </div>
    </footer>
  );
}
