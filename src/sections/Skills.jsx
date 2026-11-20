import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Network,
  Terminal,
  ArrowUpRight,
} from "lucide-react";

const skillCategories = [
  {
    number: "01",
    title: "Full Stack Development",
    subtitle: "Frontend & Backend",
    description:
      "Building responsive and interactive web applications using modern development technologies.",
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
    number: "02",
    title: "AI & Data Science",
    subtitle: "Data & Intelligence",
    description:
      "Exploring data analytics, machine learning techniques and AI-powered applications.",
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
    number: "03",
    title: "Computer Networking",
    subtitle: "Infrastructure & Connectivity",
    description:
      "Understanding network architecture, communication protocols and routing technologies.",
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
    number: "04",
    title: "Tools & Technologies",
    subtitle: "Development Environment",
    description:
      "Using essential development tools and platforms for coding, testing and productivity.",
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
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-slate-50 px-5 py-24 sm:px-8 lg:px-10"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-32 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            What I Work With
          </span>

          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
            Technical{" "}
            <span className="text-emerald-600">Skills</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            A combination of development, artificial intelligence,
            data science and networking skills that I continuously
            strengthen through hands-on learning and practical projects.
          </p>
        </motion.div>

        {/* Skills Cards */}
        <div className="grid w-full grid-cols-1 gap-7 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 md:p-9"
              >
                {/* Top Accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-emerald-500 transition-all duration-500 group-hover:w-full" />

                {/* Card Header */}
                <div className="mb-7 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 transition-colors duration-300 group-hover:bg-emerald-100">
                    <Icon
                      size={29}
                      className="text-emerald-600"
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="text-4xl font-bold tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-emerald-100">
                    {category.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mb-7">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-600">
                    {category.subtitle}
                  </p>

                  <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900">
                    {category.title}
                  </h3>

                  <p className="min-h-[72px] text-sm leading-7 text-slate-500">
                    {category.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="mb-6 h-px w-full bg-slate-100" />

                {/* Skills */}
                <div className="mt-auto">
                  <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Technologies & Skills
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Arrow */}
                <div className="mt-7 flex justify-end">
                  <ArrowUpRight
                    size={20}
                    className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="text-sm font-medium text-slate-500">
            Always learning. Always building.{" "}
            <span className="font-semibold text-emerald-600">
              Always improving.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;