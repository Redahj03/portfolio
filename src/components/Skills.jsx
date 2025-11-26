import { skills, languages } from "../data/profile";

function Pill({ children }) {
  return (
    <span className="tech-pill">
      {children}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="competences" className="container-section py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Compétences</h2>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        <div className="surface-card px-6 py-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Projets SI</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.projects.map((s) => (
              <Pill key={s}>{s}</Pill>
            ))}
          </div>
        </div>
        <div className="surface-card px-6 py-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Base de données</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.database.map((s) => (
              <Pill key={s}>{s}</Pill>
            ))}
          </div>
        </div>
        <div className="surface-card px-6 py-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Outils</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.tools.map((s) => (
              <Pill key={s}>{s}</Pill>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 surface-card px-6 py-8">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Langues</h3>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {languages.map((l) => (
            <li
              key={l.name}
              className="flex items-center justify-between rounded-2xl border border-slate-200/60 bg-white/80 px-4 py-3 text-sm font-medium text-slate-600 shadow-sm shadow-slate-900/5 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              <span className="text-slate-900 dark:text-white">{l.name}</span>
              <span className="text-xs uppercase tracking-wider text-blue-500 dark:text-sky-300">{l.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


