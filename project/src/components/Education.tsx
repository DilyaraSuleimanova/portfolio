import { BookOpen, GraduationCap, Rocket, School } from 'lucide-react';
import { t, ui, education, type Language } from '@/data/portfolio';

type Props = { language: Language };

export default function Education({ language }: Props) {
  return (
    <section id="education" className="scroll-mt-20 bg-slate-50 py-16 sm:py-20">
      <div className="animate-slide-up mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t(ui.educationTitle, language)}
        </h2>

        <article className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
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
        </article>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700">
                <School className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t(ui.highSchoolLabel, language)}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900">
                  {t(education.highSchool, language)}
                </h3>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-700">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-slate-900">
                  {t(ui.completedSubjectsTitle, language)}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                  {education.completedSubjects.map((subject) => (
                    <li key={subject.en} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" aria-hidden="true" />
                      <span>{t(subject, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>

        <article className="mt-6 flex items-center gap-4 rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Rocket className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              {t(ui.careerTitle, language)}
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{t(ui.careerGoal, language)}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
