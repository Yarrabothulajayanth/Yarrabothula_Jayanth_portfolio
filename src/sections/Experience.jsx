import { motion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Code2 } from "lucide-react";

const experiences = [
  {
    icon: BriefcaseBusiness,
    type: "Professional Experience",
    role: "Associate Software Engineer",
    company: "Infomatrix",
    period: "2026 – Present",
    description:
      "Currently undergoing professional training focused on Full Stack Development, building practical knowledge of web technologies and application development.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    icon: GraduationCap,
    type: "Education",
    role: "B.Tech – Artificial Intelligence & Data Science",
    company: "Annamacharya Institute of Technology & Sciences",
    period: "2022 – 2026",
    description:
      "Completed undergraduate studies with a focus on artificial intelligence, data science, programming and technology-driven problem solving.",
    technologies: ["Python", "SQL", "Machine Learning", "Data Science"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Professional Journey
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Experience & <span className="text-cyan-400">Education</span>
          </h2>
        </motion.div>

        <div className="relative space-y-8">
          <div className="absolute bottom-0 left-6 top-0 hidden w-px bg-slate-700 sm:block" />

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative sm:pl-20"
              >
                <div className="absolute left-0 top-6 hidden rounded-full border border-cyan-400 bg-slate-900 p-3 sm:block">
                  <Icon className="h-6 w-6 text-cyan-400" />
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-950 p-7 transition hover:border-cyan-400">
                  <p className="mb-3 text-sm font-semibold text-cyan-400">
                    {item.type}
                  </p>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="text-xl font-bold text-white">
                      {item.role}
                    </h3>

                    <span className="text-sm text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <p className="mb-4 mt-2 font-medium text-slate-300">
                    {item.company}
                  </p>

                  <p className="mb-6 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-cyan-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;