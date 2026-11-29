import { motion } from "framer-motion";

import {
  ExternalLink,
  BrainCircuit,
  Activity,
  BarChart3,
  ShoppingBag,
  Code2,
  Monitor,
} from "lucide-react";

const projects = [
{
  title: "SmartBill AI – Retail Billing & Shop Management",
  category: "Full Stack Development",
  description:
    "A full-stack retail billing and shop management application that simplifies product management, customer records, invoice generation, and sales tracking. Includes an AI-powered assistant for business-related queries, with a FastAPI backend and React frontend.",
  technologies: [
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "SQLite",
    "REST APIs",
    "Gemini AI",
  ],
  icon: BrainCircuit,
  github: "https://github.com/Yarrabothulajayanth/smart_AI-",
  demo: "https://smartbill-ai-frontend-o672.onrender.com",
},
  {
    title: "Multi-Modal Mental Disorder Detection",
    category: "Artificial Intelligence",
    description:
      "An AI-based project that analyzes social media data to identify patterns associated with mental health conditions using Natural Language Processing and Machine Learning techniques.",
    technologies: ["Python", "Machine Learning", "NLP", "BERT", "XGBoost"],
    icon: BrainCircuit,
    github: "https://github.com/Yarrabothulajayanth/mental-disorder-detection",
    demo: "",
  },
  
  {
    title: "Superstore Sales Dashboard",
    category: "Data Analytics",
    description:
      "An interactive Power BI dashboard that presents sales performance, profit trends and business insights through data visualization.",
    technologies: ["Power BI", "Excel", "Data Analysis"],
    icon: BarChart3,
    github: "https://github.com/Yarrabothulajayanth/Superstore---sales---Dashboard",
    demo: "",
  },
  {
    title: "ShopEasy E-commerce Website",
    category: "Web Development",
    description:
      "A responsive e-commerce website interface featuring product sections, navigation, promotional banners and organized product layouts.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    icon: ShoppingBag,
    github: "https://github.com/Yarrabothulajayanth/Shopeasy",
    demo: "",
  },
  {
    title: "Personal Portfolio Website",
    category: "Web Development",
    description:
      "A responsive portfolio website presenting my background, experience, skills, projects, and certifications.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    icon: Monitor,
    github: "https://github.com/Yarrabothulajayanth/developer-portfolio.git",
    demo: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-slate-950 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            My Recent Work
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured{" "}
            <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Explore some of my projects in Artificial Intelligence,
            Data Science, Data Analytics and Web Development.
            Each project represents my practical learning and
            technical skills.
          </p>
        </motion.div>

        {/* Project Cards */}

        <div className="grid gap-7 md:grid-cols-2">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className={`group rounded-2xl border border-slate-800 bg-slate-900 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 ${
                  index === projects.length - 1
                    ? "md:col-span-2 md:mx-auto md:w-1/2"
                    : ""
                }`}
              >

                {/* Icon and Category */}

                <div className="mb-6 flex items-center justify-between">

                  <div className="rounded-xl bg-cyan-400/10 p-4">
                    <Icon className="h-8 w-8 text-cyan-400" />
                  </div>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-400">
                    {project.category}
                  </span>

                </div>

                {/* Project Title */}

                <h3 className="mb-4 text-xl font-bold text-white transition group-hover:text-cyan-400">
                  {project.title}
                </h3>

                {/* Project Description */}

                <p className="mb-6 min-h-24 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Technologies */}

                <div className="mb-7 flex flex-wrap gap-2">

                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

                {/* Project Links */}

                <div className="border-t border-slate-800 pt-5">

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-400"
                    >
                      <Code2 size={18} />
                      Source Code
                    </a>
                  ) : null}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-400"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  ) : null}

                  {!project.github && !project.demo && (
                    <span className="text-sm text-slate-500">
                      Project links coming soon
                    </span>
                  )}

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Projects;