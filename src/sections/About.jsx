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
      description: "Associate Software Engineer at Infomatrix Digital Solutions",
    },
    {
      icon: Code,
      title: "Software",
      description: "Growing as an engineer through practical software development",
    },
    {
      icon: Network,
      title: "Interests",
      description: "Computer networking, data, and applied AI",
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
              I am an AI and Data Science graduate working as an Associate
              Software Engineer at Infomatrix Digital Solutions. I like
              understanding how things work, then using that knowledge to
              build useful technology.
            </p>

            <p className="leading-8 text-slate-600">
              My interests span software development, computer networking,
              and data. I am still learning, and I value clear thinking,
              hands-on practice, and solutions that are useful to real people.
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