import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppLanguage, AppView } from '../types/diagnosis';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'diagnose', label: t.nav.diagnose },
    { id: 'guide', label: t.nav.guide },
    { id: 'methodology', label: t.nav.methodology },
    { id: 'history', label: t.nav.history },
  ];

  const handleNav = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  const renderLanguageSwitch = () => (
    <div
      role="group"
      aria-label={t.nav.languageSwitchAria}
      className="inline-flex items-center p-0.5 bg-[#f2f5f1] border border-[#dce3da] rounded-lg shrink-0"
    >
      {(['vi', 'en'] as AppLanguage[]).map((code) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-white text-[#1f5b3f] shadow-xs'
                : 'text-[#4b5d52] hover:text-[#16221b]'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-[#fafbf9]/95 backdrop-blur-sm border-b border-[#dce3da]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-semibold tracking-tight text-[#16221b] hover:text-[#1f5b3f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.appName}
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              activeView === item.id || (item.id === 'diagnose' && activeView === 'results');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b cursor-pointer ${
                  isActive
                    ? 'text-[#1f5b3f] border-[#1f5b3f]'
                    : 'text-[#4b5d52] border-transparent hover:text-[#16221b] hover:border-[#c4d0c0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + 1 primary action + mobile trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          {renderLanguageSwitch()}

          <button
            type="button"
            onClick={() => handleNav('diagnose')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#16221b] hover:bg-[#f2f5f1] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#dce3da] bg-[#fafbf9] px-5 py-3 flex flex-col gap-1"
        >
          {navItems.map((item) => {
            const isActive =
              activeView === item.id || (item.id === 'diagnose' && activeView === 'results');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#e6efe9] text-[#1f5b3f]'
                    : 'text-[#4b5d52] hover:bg-[#f2f5f1] hover:text-[#16221b]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('diagnose')}
            className="mt-2 w-full px-4 py-2.5 text-sm font-medium text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors cursor-pointer"
          >
            {t.nav.cta}
          </button>
        </nav>
      )}
    </header>
  );
}
