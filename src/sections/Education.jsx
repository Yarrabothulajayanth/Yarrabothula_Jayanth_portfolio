import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = {
  degree: "B.Tech in Artificial Intelligence & Data Science",
  institution: "Annamacharya Institute of Technology & Sciences",
  period: "2022 – 2026",
  focus: ["Python", "SQL", "Machine Learning", "Data Science"],
};

function Education() {
  return (
    <section id="education" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">
            Academic background
          </p>
          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Education
          </h2>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-9"
        >
          <span className="mx-auto mb-5 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
            <GraduationCap size={26} aria-hidden="true" />
          </span>
          <h3 className="text-2xl font-bold text-slate-900">
            {education.degree}
          </h3>
          <p className="mt-3 font-medium text-slate-600">
            {education.institution}
          </p>
          <p className="mt-2 text-sm text-slate-500">{education.period}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {education.focus.map((item) => (
              <span
                key={item}
                className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Education;
