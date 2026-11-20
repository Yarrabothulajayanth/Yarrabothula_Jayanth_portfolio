import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";

const certifications = [
  {
    title: "Data Mining",
    issuer: "Simplilearn",
    category: "Data",
    file: "/certificates/data-mining-simplilearn.pdf",
  },
  {
    title: "Networking Basics",
    issuer: "Certificate of completion",
    category: "Networking",
    file: "/certificates/networking-basics.pdf",
  },
  {
    title: "Prompt Engineering",
    issuer: "AWS",
    category: "Artificial Intelligence",
    file: "/certificates/prompt-engineering-aws.pdf",
  },
  {
    title: "Microsoft Learn Achievements",
    issuer: "Microsoft Learn",
    category: "Professional Learning",
    file: "/certificates/microsoft-learn-achievements.pdf",
  },
  {
    title: "Cloud Learning",
    issuer: "AWS",
    category: "Cloud",
    file: "/certificates/aws-cloud.pdf",
  },
  {
    title: "Data Analytics",
    issuer: "Deloitte",
    category: "Data",
    file: "/certificates/deloitte-data-analytics.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Learning in practice
          </p>
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Certificates
          </h2>
          <p className="mt-4 text-slate-500">
            A selection of learning across software, networks, cloud, and data.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item, index) => (
            <motion.article
              key={item.file}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex min-h-64 flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
            >
              <div className="mb-6 flex items-start justify-between">
                <span className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                  <Award size={23} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  {item.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{item.issuer}</p>
              <a
                href={item.file}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                View certificate
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
