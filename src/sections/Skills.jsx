import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Network,
  Database,
  Globe,
  Terminal,
} from "lucide-react";

const skillCategories = [
  {
    title: "Full Stack Development",
    description: "Building responsive websites and web applications.",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "Tailwind CSS",
      "Python",
      "REST APIs",
    ],
  },
  {
    title: "AI & Data Science",
    description: "Working with data, machine learning and AI technologies.",
    icon: BrainCircuit,
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Machine Learning",
      "Power BI",
      "Data Analysis",
    ],
  },
  {
    title: "Computer Networking",
    description: "Learning network infrastructure and communication.",
    icon: Network,
    skills: [
      "TCP/IP",
      "OSI Model",
      "Subnetting",
      "Routing",
      "Switching",
      "DNS",
      "DHCP",
      "Cisco Packet Tracer",
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Tools used for development and technical learning.",
    icon: Terminal,
    skills: [
      "VS Code",
      "Git",
      "GitHub",
      "MySQL",
      "Postman",
      "Linux Basics",
      "Microsoft Excel",
      "Power BI",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Technical Expertise
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            My technical skill set covers software development,
            artificial intelligence, data science and computer networking.
            I continuously work on improving my knowledge through
            practical learning and projects.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-slate-700 bg-slate-950 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="rounded-xl bg-cyan-400/10 p-3">
                    <Icon className="h-8 w-8 text-cyan-400" />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="mb-6 text-sm leading-6 text-slate-400">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;