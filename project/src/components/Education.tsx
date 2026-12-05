import { GraduationCap } from 'lucide-react';
import { t, ui, education, type Language } from '@/data/portfolio';

type Props = { language: Language };

export default function Education({ language }: Props) {
  return (
    <section id="education" className="scroll-mt-20 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t(ui.educationTitle, language)}
        </h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:gap-8 sm:p-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-600/10 text-teal-700">
              <GraduationCap className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">
                {t(education.institution, language)}
              </h3>
              <p className="mt-1 text-sm font-medium text-teal-700">{t(ui.role, language)}</p>
              <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-slate-500">{t(ui.degreeLabel, language)}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{t(education.degree, language)}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t(ui.fieldLabel, language)}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{t(education.fieldOfStudy, language)}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t(ui.periodLabel, language)}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{t(education.period, language)}</dd>
                </div>
              </dl>
              <p className="mt-6 leading-relaxed text-slate-600">{t(education.details, language)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
