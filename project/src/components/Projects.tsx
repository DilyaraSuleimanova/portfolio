import { ExternalLink, Code2 } from 'lucide-react';
import { t, ui, projects, type Language } from '@/data/portfolio';

type Props = { language: Language };

export default function Projects({ language }: Props) {
  return (
    <section id="projects" className="animate-slide-up scroll-mt-20 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t(ui.projectsTitle, language)}
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">{t(ui.projectsSubtitle, language)}</p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={index}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600/10 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900">
                {t(project.title, language)}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {t(project.description, language)}
              </p>
              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t(ui.techLabel, language)}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t(ui.viewCode, language)}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
