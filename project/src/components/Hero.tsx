import { t, ui, profile, type Language } from '@/data/portfolio';
import { contactIcons } from '@/components/contactIcons';
import { contactLinks } from '@/data/portfolio';

type Props = { language: Language };

export default function Hero({ language }: Props) {
  return (
    <section id="about" className="animate-slide-up scroll-mt-20 bg-gradient-to-b from-teal-50 via-white to-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 md:grid-cols-[1.2fr_0.8fr] md:pb-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            {t(ui.greeting, language)}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t(profile.fullName, language)}
          </h1>
          <p className="mt-4 inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-800">
            {t(ui.role, language)}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            {t(profile.introduction, language)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {contactLinks.map((link) => {
              const Icon = contactIcons[link.type];
              return (
                <a
                  key={link.type}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.type}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-600 hover:shadow"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs md:max-w-sm">
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-teal-200/60 to-emerald-100/40 blur-2xl" aria-hidden="true" />
            <img
              src={profile.photoUrl}
              alt={t(profile.fullName, language)}
              loading="eager"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-xl ring-1 ring-slate-900/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Biography({ language }: Props) {
  return (
    <section className="animate-slide-up bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t(ui.aboutTitle, language)}
        </h2>
        <div className="mt-6 rounded-2xl border-l-4 border-teal-600 bg-slate-50 p-6 sm:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            {t(ui.biographyLabel, language)}
          </h3>
          <p className="mt-3 leading-relaxed text-slate-700">{t(profile.biography, language)}</p>
        </div>
      </div>
    </section>
  );
}
