import { motion } from "framer-motion";

const certifications = [
  {
    title: "Introduction to End-to-End Analytics Using Microsoft Fabric",
    issuer: "Microsoft Learn",
    date: "July 2026",
    category: "Data Analytics",
    file: "/certificates/microsoft-fabric.pdf",
  },
  {
    title: "Artificial Intelligence Internship (30 Days)",
    issuer: "PanTech Solutions",
    date: "October 2024",
    category: "Artificial Intelligence",
    file: "/certificates/ai-internship.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-cyan-400 font-semibold mb-3">
            MY ACHIEVEMENTS
          </p>

          <h2 className="text-4xl font-bold text-white">
            Certifications & Internships
          </h2>

          <p className="text-slate-400 mt-4">
            Learning, improving and building my technical skills.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {certifications.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-7 hover:border-cyan-400 transition"
            >
              <div className="text-cyan-400 text-3xl mb-5">
                🏆
              </div>

              <p className="text-cyan-400 text-sm mb-3">
                {item.category}
              </p>

              <h3 className="text-xl font-bold text-white mb-4">
                {item.title}
              </h3>

              <p className="text-slate-400 mb-2">
                Issued by: {item.issuer}
              </p>

              <p className="text-slate-500 text-sm mb-6">
                {item.date}
              </p>

              <a
                href={item.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-cyan-500 text-slate-950 font-semibold px-5 py-2.5 rounded-lg hover:bg-cyan-400 transition"
              >
                View Certificate ↗
              </a>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Certifications;