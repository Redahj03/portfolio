import { motion } from "framer-motion";
import { experiences } from "../data/profile";

export default function ExperienceTimeline() {
  return (
    <section id="experiences" className="container-section py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Expériences professionnelles</h2>
      <div className="mt-10 space-y-10">
        {experiences.map((exp, idx) => {
          const hasVisualSupport = Boolean(exp.background);

          if (hasVisualSupport) {
            return (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative overflow-hidden rounded-3xl shadow-lg shadow-slate-900/40"
              >
                <div className="absolute inset-0">
                  <img
                    src={exp.background}
                    alt={`Contexte professionnel ${exp.company}`}
                    className="h-full w-full object-cover brightness-[0.85] contrast-[0.95]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/70 to-slate-900/60 backdrop-blur-[2px]" />
                </div>

                <div className="relative grid gap-8 p-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">
                  <div className="flex flex-col gap-4 text-white">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-semibold leading-tight">{exp.title}</h3>
                        <p className="text-sm uppercase tracking-wide text-blue-200/90">{exp.company}</p>
                      </div>
                      <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-wide text-slate-100 ring-1 ring-inset ring-white/20">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-100/90">{exp.project}</p>
                    <ul className="space-y-2 text-sm text-slate-100/85">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-blue-300" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.gallery?.length > 0 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {exp.gallery.map((photo, photoIdx) => (
                        <div
                          key={photo}
                          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur transition duration-500 hover:border-white/30"
                        >
                          <div className="relative h-44 w-full overflow-hidden rounded-xl sm:h-48">
                            <img
                              src={photo}
                              alt={`Moment Decathlon ${photoIdx + 1}`}
                              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          }

          return (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="surface-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{exp.title}</h3>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-300">{exp.company}</p>
                </div>
                <span className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                  {exp.period}
                </span>
              </div>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300">{exp.project}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-200">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-blue-500/70 dark:bg-sky-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}


