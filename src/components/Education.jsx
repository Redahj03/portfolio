import { motion } from "framer-motion";
import { education } from "../data/profile";

export default function Education() {
  return (
    <section id="formations" className="container-section py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Formations académiques</h2>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {education.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="surface-card px-6 py-8"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-500/80 dark:text-sky-300">{e.period}</div>
            <div className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{e.title}</div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{e.school}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


