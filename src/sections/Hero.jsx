import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Code2,
  Network,
  BrainCircuit,
  Terminal,
  Sparkles,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-50 px-6 pb-16 pt-32"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-green-100/70 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Availability Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-sm font-medium text-emerald-700">
              Associate Software Engineer@infomatrix
            </span>
          </div>

          <p className="mb-3 text-lg font-medium text-slate-500">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-7xl">
            Yarrabothula Jayanth
            <span className="text-emerald-600">.</span>
          </h1>

          {/* Designation */}
          <h2 className="mt-5 text-2xl font-bold leading-relaxed text-slate-700 md:text-3xl">
            Full Stack Developer
            <span className="text-emerald-600"> & </span>
            Technology Enthusiast
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
            AI and Data Science graduate with an interest in building
            modern web applications, exploring Artificial Intelligence,
            and understanding computer networking technologies.
            Passionate about learning and developing practical solutions.
          </p>

          {/* Technology Tags */}
          <div className="mt-7 flex flex-wrap gap-3">
            {[
              "React.js",
              "JavaScript",
              "Python",
              "SQL",
              "Networking",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-emerald-100 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-emerald-400 hover:text-emerald-700"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-1 hover:bg-emerald-700"
            >
              View My Work
              <ArrowUpRight size={19} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-emerald-500 hover:text-emerald-700"
            >
              Download CV
              <Download size={19} />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-5">
            <a
              href="https://www.linkedin.com/in/yarrabothulajayanth/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 transition hover:text-emerald-600"
            >
              <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45z" />
              </svg>
            </a>

            <a
              href="https://github.com/yarrabothulajayanth"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 transition hover:text-emerald-600"
            >
              <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.61-3.37-1.2-3.37-1.2-.45-1.17-1.11-1.48-1.11-1.48-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.55 2.34 1.1 2.91.84.09-.66.35-1.1.63-1.36-2.22-.26-4.55-1.13-4.55-5.03 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.29.1-2.69 0 0 .84-.27 2.75 1.04A9.4 9.4 0 0 1 12 6.7c.85 0 1.71.12 2.51.34 1.91-1.31 2.75-1.04 2.75-1.04.55 1.4.2 2.43.1 2.69.64.71 1.03 1.62 1.03 2.73 0 3.91-2.34 4.77-4.57 5.02.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.13 10.13 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60">

            {/* Profile Image */}
            <div className="mb-7 flex justify-center">
              <div className="h-44 w-44 rounded-full border-4 border-emerald-500 p-1 shadow-xl shadow-emerald-100 transition duration-500 hover:scale-105">
                <img
                  src="/profile.png"
                  alt="Jayanth Yarrabothula"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>

            {/* Card Header */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
              </div>

              <span className="text-xs font-medium text-slate-400">
                developer.profile
              </span>
            </div>

            {/* Developer Information */}
            <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">

              <p className="mb-3 font-mono text-sm font-semibold text-emerald-700">
                const developer = {"{"}
              </p>

              <div className="space-y-3 pl-5 font-mono text-sm">
                <p>
                  <span className="text-purple-600">name:</span>{" "}
                  <span className="text-emerald-700">"Yarrabothula Jayanth"</span>
                </p>

                <p>
                  <span className="text-purple-600">role:</span>{" "}
                  <span className="text-emerald-700">"Associate Software Engineer"</span>
                </p>

                <p>
                  <span className="text-purple-600">degree:</span>{" "}
                  <span className="text-emerald-700">"AI & Data Science"</span>
                </p>

                <p>
                  <span className="text-purple-600">interests:</span>{" "}
                  <span className="text-emerald-700">["Web", "AI", "Networks"]</span>
                </p>
              </div>

              <p className="mt-3 font-mono text-sm font-semibold text-emerald-700">
                {"}"}
              </p>
            </div>

            {/* Interest Cards */}
            <div className="grid grid-cols-3 gap-3">

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center transition hover:border-emerald-300 hover:shadow-md">
                <Code2 className="mx-auto mb-2 text-emerald-600" size={24} />
                <p className="text-xs font-medium text-slate-600">
                  Development
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center transition hover:border-emerald-300 hover:shadow-md">
                <BrainCircuit className="mx-auto mb-2 text-purple-600" size={24} />
                <p className="text-xs font-medium text-slate-600">
                  AI & Data
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3 text-center transition hover:border-emerald-300 hover:shadow-md">
                <Network className="mx-auto mb-2 text-emerald-600" size={24} />
                <p className="text-xs font-medium text-slate-600">
                  Networking
                </p>
              </div>
            </div>

            {/* Bottom Information */}
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <Terminal size={18} className="text-emerald-600" />
              <span className="text-xs text-slate-500">
                Building skills through practical projects
              </span>
              <Sparkles size={16} className="ml-auto text-emerald-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;