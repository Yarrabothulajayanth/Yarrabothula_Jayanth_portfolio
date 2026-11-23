import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";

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
              Associate Software Engineer @ Infomatrix Digital Solutions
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
            Software engineer with a data science foundation
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
            I enjoy building practical applications and exploring how
            networks and data bring ideas together.
          </p>

          {/* Technology Tags */}
          <div className="mt-7 flex flex-wrap gap-3">
            {[
              "Software development",
              "Computer networks",
              "Data & AI",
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
          className="hero-profile-card mx-auto w-full max-w-md"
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

            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
                Associate Software Engineer
              </p>
              <p className="mt-2 text-slate-600">
                Infomatrix Digital Solutions
              </p>
              <p className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-500">
                <MapPin size={16} aria-hidden="true" />
                Ananthapur, Andhra Pradesh
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {["Software", "Networking", "Data"].map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;