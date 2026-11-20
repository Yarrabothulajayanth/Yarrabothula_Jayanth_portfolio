import { motion } from "framer-motion";
import {
  Cable,
  Network,
  Router,
  Server,
  ShieldCheck,
  Radio,
} from "lucide-react";

const protocolGroups = [
  {
    icon: Network,
    title: "Addressing & control",
    protocols: ["IPv4", "IPv6", "ARP", "ICMP"],
    description:
      "Addressing, neighbor discovery, and reachability diagnostics.",
  },
  {
    icon: Cable,
    title: "Transport",
    protocols: ["TCP", "UDP"],
    description:
      "Reliable and connectionless transport used by networked applications.",
  },
  {
    icon: Server,
    title: "Network services",
    protocols: ["DNS", "DHCP", "NTP"],
    description:
      "Name resolution, automatic address assignment, and time synchronization.",
  },
  {
    icon: Router,
    title: "Routing",
    protocols: ["RIP", "OSPF", "BGP"],
    description:
      "Route selection and exchange within and between networks.",
  },
  {
    icon: Network,
    title: "Switching",
    protocols: ["VLAN / 802.1Q", "STP", "RSTP"],
    description:
      "Network segmentation and loop prevention at the link layer.",
  },
  {
    icon: ShieldCheck,
    title: "Access & management",
    protocols: ["SSH", "SNMP", "Syslog"],
    description:
      "Secure device access, monitoring, and event collection.",
  },
  {
    icon: Radio,
    title: "Application & file transfer",
    protocols: ["HTTP", "HTTPS", "SMTP", "FTP", "SFTP"],
    description:
      "Common protocols for web traffic, email, and file transfer.",
  },
  {
    icon: ShieldCheck,
    title: "Security protocols",
    protocols: ["TLS", "IPsec", "802.1X"],
    description:
      "Encryption, secure tunnels, and network access control.",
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
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Protocols to know
          </p>
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Computer <span className="text-cyan-400">Networking</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-500">
            A practical protocol map for junior and intermediate network
            engineering, from IP fundamentals and core services to routing,
            switching, and operations.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {protocolGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >
                <span className="mx-auto mb-5 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {group.protocols.map((protocol) => (
                    <span
                      key={protocol}
                      className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800"
                    >
                      {protocol}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Networking;
