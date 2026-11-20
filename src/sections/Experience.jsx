import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Infomatrix Digital Solutions",
    period: "Oct 2026 – Present",
    description:
      "Growing my software engineering experience at Infomatrix Digital Solutions.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
    type: "Current role",
  },
  {
    role: "Data Science Intern",
    company: "Cognifyz Technologies",
    period: "Jan 2026 – Oct 2026",
    description:
      "Completed a data science internship at Cognifyz Technologies.",
    technologies: [],
    type: "Internship",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Where I have worked
          </p>
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Professional Experience
          </h2>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((item, index) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-emerald-300 hover:shadow-lg sm:p-8"
            >
              <span className="mx-auto mb-5 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <BriefcaseBusiness size={24} aria-hidden="true" />
              </span>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">
                {item.type}
              </p>
              <h3 className="text-2xl font-bold text-slate-900">
                {item.role}
              </h3>
              <p className="mt-2 font-medium text-slate-600">{item.company}</p>
              <p className="mt-2 text-sm text-slate-500">{item.period}</p>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">
                {item.description}
              </p>
              {item.technologies.length > 0 && (
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
