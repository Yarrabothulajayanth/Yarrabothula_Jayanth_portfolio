import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xl font-bold text-white"
        >
          Jayanth<span className="text-cyan-400">.</span>
        </motion.div>

        {/* Footer Text */}
        <p className="text-slate-400 text-sm text-center">
          Building my skills, one project at a time.
        </p>

        {/* Social Links */}
        <div className="flex gap-6 text-sm">
          <a
            href="https://www.linkedin.com/in/yarrabothulajayanth/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:yarrabothula1000@gmail.com"
            className="text-slate-400 hover:text-cyan-400 transition"
          >
            Email
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-7 pt-5 border-t border-slate-800">
        <p className="text-slate-500 text-xs">
          © {new Date().getFullYear()} Jayanth. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;