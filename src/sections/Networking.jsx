import { motion } from "framer-motion";
import {
  Network,
  Router,
  Cable,
  Server,
  ShieldCheck,
  Monitor,
} from "lucide-react";

const networkingTopics = [
  {
    icon: Network,
    title: "OSI & TCP/IP Models",
    description:
      "Understanding network communication layers, protocols and data transmission.",
  },
  {
    icon: Router,
    title: "Routing & Switching",
    description:
      "Learning how routers and switches connect devices and forward network traffic.",
  },
  {
    icon: Cable,
    title: "IP Addressing & Subnetting",
    description:
      "Practicing IPv4 addressing, subnet masks, CIDR and network calculations.",
  },
  {
    icon: Server,
    title: "Network Services",
    description:
      "Exploring DNS, DHCP and other essential network services.",
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    description:
      "Building foundational knowledge of network security and protection.",
  },
  {
    icon: Monitor,
    title: "Practical Networking",
    description:
      "Creating and testing network topologies using Cisco Packet Tracer.",
  },
];

const Networking = () => {
  return (
    <section id="networking" className="bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Exploring Network Engineering
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Computer <span className="text-cyan-400">Networking</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            I am developing my knowledge of computer networking through
            structured learning and hands-on practice. My focus includes
            network fundamentals, infrastructure and troubleshooting.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {networkingTopics.map((topic, index) => {
            const Icon = topic.icon;

            return (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400"
              >
                <div className="mb-5 inline-flex rounded-xl bg-cyan-400/10 p-4">
                  <Icon className="h-8 w-8 text-cyan-400" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-white">
                  {topic.title}
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  {topic.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-8 text-center"
        >
          <h3 className="mb-3 text-2xl font-bold text-white">
            Learning Through Practice
          </h3>

          <p className="mx-auto max-w-2xl leading-7 text-slate-400">
            I believe practical experience is essential to understanding
            networking. I use Cisco Packet Tracer to explore network
            configurations, device connectivity and troubleshooting.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Networking;