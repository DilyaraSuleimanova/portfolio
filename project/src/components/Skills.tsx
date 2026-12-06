import { t, ui, skills, skillCategoryLabels, type Language, type SkillCategory } from '@/data/portfolio';

type Props = { language: Language };

export default function Skills({ language }: Props) {
  const categories = Object.keys(skillCategoryLabels) as SkillCategory[];

  return (
    <section id="skills" className="animate-slide-up scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t(ui.skillsTitle, language)}
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">{t(ui.skillsSubtitle, language)}</p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-700">
                {t(skillCategoryLabels[category], language)}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-teal-300 hover:text-teal-700"
                    >
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
