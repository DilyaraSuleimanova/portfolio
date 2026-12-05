import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { t, ui, type Language, type UiKey } from '@/data/portfolio';

type Props = {
  language: Language;
  onLanguageChange: (lang: Language) => void;
};

const navItems: UiKey[] = ['navAbout', 'navEducation', 'navSkills', 'navProjects', 'navContact'];

const sectionIds: Record<string, string> = {
  navAbout: 'about',
  navEducation: 'education',
  navSkills: 'skills',
  navProjects: 'projects',
  navContact: 'contact',
};

export default function Header({ language, onLanguageChange }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#about"
          className={`text-base font-bold tracking-tight transition-colors sm:text-lg ${
            scrolled ? 'text-slate-900' : 'text-slate-900'
          }`}
        >
          <span className="text-teal-600">{'<'}</span> Dilyara <span className="text-teal-600">{'/>'}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((key) => (
            <a
              key={key}
              href={`#${sectionIds[key]}`}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-teal-700"
            >
              {t(ui[key], language)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher language={language} onChange={onLanguageChange} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={t(ui.openMenu, language)}
            className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden" aria-label="Mobile">
          {navItems.map((key) => (
            <a
              key={key}
              href={`#${sectionIds[key]}`}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-700"
            >
              {t(ui[key], language)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
