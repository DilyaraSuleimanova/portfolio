import { ArrowUp, MapPin } from 'lucide-react';
import { t, ui, contactLinks, contactLabels, type Language } from '@/data/portfolio';
import { contactIcons } from '@/components/contactIcons';

type Props = { language: Language };

export default function Contact({ language }: Props) {
  return (
    <section id="contact" className="animate-slide-up scroll-mt-20 bg-slate-900 py-16 text-slate-100 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {t(ui.contactTitle, language)}
        </h2>
        <p className="mt-2 max-w-2xl text-slate-400">{t(ui.contactSubtitle, language)}</p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-xl border border-slate-700/60 bg-slate-800/60 p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-slate-400">
                  {t(ui.locationLabel, language)}
                </span>
                <span className="mt-0.5 block font-medium text-white">{t(ui.location, language)}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t(ui.socialsLabel, language)}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {contactLinks.map((link) => {
                const Icon = contactIcons[link.type];
                return (
                  <a
                    key={link.type}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/60 hover:bg-slate-800"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-600/15 text-teal-400 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-white">
                        {t(contactLabels[link.type], language)}
                      </span>
                      <span className="block truncate text-sm text-slate-400">{link.handle}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ language }: Props) {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 py-8 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Dilyara Suleimanova. {t(ui.footerNote, language)}</p>
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-4 py-2 font-medium text-slate-300 transition-colors hover:border-teal-500 hover:text-teal-400"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          {t(ui.backToTop, language)}
        </a>
      </div>
    </footer>
  );
}
