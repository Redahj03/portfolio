import { motion } from "framer-motion";
import { FiLayers, FiTrendingUp, FiUsers } from "react-icons/fi";
import { personal } from "../data/profile";

const highlights = [
  {
    icon: FiTrendingUp,
    title: "Pilotage Retail",
    description: "Performance commerciale & data produit",
  },
  {
    icon: FiLayers,
    title: "Méthodes agiles",
    description: "Scrum, Kanban, cadrage AMOA & tests",
  },
  {
    icon: FiUsers,
    title: "Leadership d’équipe",
    description: "Accompagnement, formation & coaching terrain",
  },
];

export default function Hero() {
  return (
    <section
      id="accueil"
      className="container-section relative isolate overflow-hidden rounded-[2.8rem] border border-slate-200/50 bg-white/90 px-6 py-16 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.75)] backdrop-blur-lg dark:border-white/10 dark:bg-white/5 md:px-14 md:py-24"
    >
      <div className="pointer-events-none absolute -left-24 top-0 hidden h-64 w-64 rounded-full bg-gradient-to-br from-blue-500/35 via-sky-400/20 to-transparent blur-3xl md:block" />
      <div className="pointer-events-none absolute bottom-10 right-[-3rem] h-60 w-60 rounded-full bg-gradient-to-tl from-fuchsia-500/30 via-transparent to-sky-400/20 blur-3xl" />
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-50/80 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm shadow-blue-200/40 dark:border-sky-400/40 dark:bg-sky-500/10 dark:text-sky-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            {personal.availability} · {personal.rhythm}
          </div>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl lg:text-6xl dark:text-white">
              {personal.fullName}
            </h1>
            <p className="mt-3 text-lg font-medium text-slate-600 dark:text-slate-200">{personal.role}</p>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">{personal.summary}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              Me contacter
            </a>
            <a
              href="#experiences"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/70 bg-white/70 px-5 py-3 text-sm font-medium text-slate-700 shadow-sm shadow-slate-900/5 transition hover:border-blue-300 hover:text-blue-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:border-sky-400/70"
            >
              Voir mes expériences
            </a>
          </div>
          <div className="grid gap-4 pt-8 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/80 p-4 shadow-sm shadow-slate-900/5 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/70"
              >
                <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-gradient-to-br from-blue-500/20 via-sky-400/20 to-transparent blur-lg transition group-hover:opacity-80" />
                <Icon className="text-lg text-blue-500 dark:text-sky-300" />
                <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mx-auto flex w-full max-w-sm justify-center"
        >
          <div className="relative w-full overflow-hidden rounded-[2.4rem] border border-slate-200/70 bg-white/80 p-4 shadow-[0_30px_80px_-50px_rgba(37,99,235,0.55)] dark:border-white/10 dark:bg-white/5">
            <div className="absolute inset-x-14 top-6 h-40 rounded-full bg-gradient-to-br from-blue-500/25 via-transparent to-fuchsia-400/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[1.8rem]">
              <img src="/Profile.jpeg" alt="Portrait de Mohamed EL HAJJAJI" className="h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 right-4 w-48 rounded-3xl border-2 border-blue-300/50 bg-gradient-to-br from-white/95 to-blue-50/90 p-4 text-xs font-medium text-slate-700 shadow-2xl shadow-blue-500/30 backdrop-blur-sm dark:border-sky-400/50 dark:from-slate-900/95 dark:to-slate-800/90 dark:text-slate-100 z-10">
              <p className="text-[10px] uppercase tracking-[0.15em] font-bold text-blue-600 dark:text-sky-400 mb-1.5">Focus 2025</p>
              <p className="mt-1.5 text-sm font-bold leading-tight text-slate-900 dark:text-white">Expérience client augmentée</p>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300 font-medium">Retail · CRM · Produits digitaux</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

