import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero, { Biography } from '@/components/Hero';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact, { Footer } from '@/components/Contact';
import { languageOrder, type Language } from '@/data/portfolio';

const storageKey = 'portfolio-language';

function getInitialLanguage(): Language {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(storageKey);
    if (saved && (languageOrder as string[]).includes(saved)) {
      return saved as Language;
    }
  }
  return 'kk';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(storageKey, language);
  }, [language]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
      <Header language={language} onLanguageChange={setLanguage} />
      <main>
        <Hero language={language} />
        <Biography language={language} />
        <Education language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}
