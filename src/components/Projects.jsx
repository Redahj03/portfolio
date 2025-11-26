import { motion } from "framer-motion";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <section id="projets" className="container-section py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Projets</h2>
      <div className="mt-8 space-y-10">
        {projects.map((p, idx) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.05 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/60 bg-white/90 shadow-[0_45px_120px_-80px_rgba(15,23,42,0.75)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_50px_120px_-85px_rgba(37,99,235,0.55)]"
          >
            {p.teamImage && (
              <div className="absolute inset-0">
                <img
                  src={p.teamImage}
                  alt={`Contexte ${p.name}`}
                  className="h-full w-full object-cover brightness-[0.75] contrast-[0.95]"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-900/75 to-slate-900/60" />
              </div>
            )}

            <div className="relative grid gap-8 p-8 md:grid-cols-[320px,1fr]">
              <div className="flex flex-col gap-5 text-white">
                {p.logo && (
                  <div className="flex items-center gap-4">
                    <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/10 p-4 backdrop-blur">
                      <img src={p.logo} alt={`Logo ${p.name}`} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-semibold">{p.name}</h3>
                      <p className="text-sm uppercase tracking-wide text-blue-300">{p.role}</p>
                    </div>
                  </div>
                )}
                <p className="text-base text-slate-100/90">{p.description}</p>
                <ul className="space-y-2 text-sm text-slate-200/90">
                  {p.highlights?.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {p.link && p.link !== "#" && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="btn-primary w-fit text-sm">
                    Voir le projet
                  </a>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {p.showcase && (
                  <a
                    href={p.showcase}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur"
                  >
                    <img
                      src={p.showcase}
                      alt={`Aperçu de l'application ${p.name}`}
                      className="h-full w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-end justify-between rounded-xl bg-gradient-to-t from-black/70 via-black/10 to-transparent px-3 py-2 text-xs font-medium text-white">
                      <span>Mockups de l’application</span>
                      <span className="text-[10px] uppercase tracking-wider">Cliquer pour agrandir</span>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}


