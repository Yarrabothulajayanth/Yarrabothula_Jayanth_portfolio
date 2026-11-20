import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
  Code,
  Network,
} from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Tech in Artificial Intelligence and Data Science",
    },
    {
      icon: BriefcaseBusiness,
      title: "Current Role",
      description: "Associate Software Engineer at Infomatrix",
    },
    {
      icon: Code,
      title: "Development",
      description: "Learning Full Stack Development and modern web technologies",
    },
    {
      icon: Network,
      title: "Networking",
      description: "Exploring computer networks, routing and switching",
    },
  ];

  return (
    <section id="about" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            About <span className="text-emerald-600">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 md:grid-cols-2">

          {/* About Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-5 text-2xl font-bold text-slate-900">
              Building my journey in technology
            </h3>

            <p className="mb-5 leading-8 text-slate-600">
              I am an Artificial Intelligence and Data Science graduate
              with an interest in building practical technology solutions.
              Currently, I am working as an Associate Software Engineer
              at Infomatrix, where I am developing my skills in Full Stack
              Development.
            </p>

            <p className="leading-8 text-slate-600">
              Along with software development, I am exploring Artificial
              Intelligence, Data Science, and Computer Networking.
              I enjoy learning new technologies, solving problems, and
              turning ideas into useful applications.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-100"
                >
                  <Icon className="mb-4 h-8 w-8 text-emerald-600" />

                  <h4 className="mb-2 font-semibold text-slate-900">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;