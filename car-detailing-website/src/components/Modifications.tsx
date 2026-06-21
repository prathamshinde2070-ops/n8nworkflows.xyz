import { motion } from "framer-motion";
import { Gauge, Zap, Sparkles, Wrench, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { modPackages } from "../data/content";

const icons = { Gauge, Zap, Sparkles, Wrench } as const;

export default function Modifications() {
  return (
    <section id="modifications" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/5 blur-[160px]" />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Performance & Modifications"
          title="Builds engineered for the road and the track"
          description="From subtle stance upgrades to full performance builds — our fabrication team brings your spec sheet to life."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {modPackages.map((m, i) => {
            const Icon = icons[m.icon as keyof typeof icons];
            return (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass group relative flex items-start gap-5 rounded-2xl p-7 transition-colors hover:border-ember/40"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric/20 to-electric/5 text-electric">
                  <Icon size={26} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl text-white">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-smoke">{m.description}</p>
                </div>
                <ArrowUpRight
                  size={20}
                  className="absolute right-6 top-7 text-smoke/40 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ember"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
