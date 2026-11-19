import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Let's <span className="text-cyan-400">Connect</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Interested in working together or discussing technology?
            Feel free to contact me. I'm always open to learning
            opportunities and professional connections.
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Contact Information */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-2xl font-bold text-white">
              Contact Information
            </h3>

            <div className="space-y-6">

              <a
                href="mailto:yarrabothula1000@gmail.com"
                className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-950 p-5 transition hover:border-cyan-400"
              >
                <span className="text-3xl text-cyan-400">@</span>

                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="break-all font-medium text-white">
                    yarrabothula1000@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/yarrabothulajayanth/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-950 p-5 transition hover:border-cyan-400"
              >
                <span className="text-2xl font-bold text-cyan-400">
                  in
                </span>

                <div>
                  <p className="text-sm text-slate-400">LinkedIn</p>
                  <p className="font-medium text-white">
                    Connect with me
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-950 p-5">
                <span className="text-2xl text-cyan-400">⌖</span>

                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="font-medium text-white">India</p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-700 bg-slate-950 p-7"
          >
            <h3 className="mb-6 text-2xl font-bold text-white">
              Send Me a Message
            </h3>

            <form
              action="mailto:yarrabothula1000@gmail.com"
              method="POST"
              encType="text/plain"
              className="space-y-5"
            >

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Your Name
                </label>

                <input
                  type="text"
                  name="Name"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Your Email
                </label>

                <input
                  type="email"
                  name="Email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Subject
                </label>

                <input
                  type="text"
                  name="Subject"
                  placeholder="Enter subject"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Message
                </label>

                <textarea
                  name="Message"
                  rows="4"
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-400 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Send Message →
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;