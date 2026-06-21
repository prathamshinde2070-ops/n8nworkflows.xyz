import { motion } from "framer-motion";
import { Droplets, ShieldCheck, Sparkles, Brush } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    icon: Droplets,
    title: "Hand Wash & Decon",
    description: "Two-bucket hand wash, iron and tar removal, and clay bar decontamination on every visit.",
  },
  {
    icon: Brush,
    title: "Paint Correction",
    description: "Multi-stage machine polishing to remove swirls, scratches, and oxidation down to a mirror finish.",
  },
  {
    icon: ShieldCheck,
    title: "Ceramic Coating",
    description: "9H professional-grade ceramic coatings with up to 5-year protection and extreme hydrophobics.",
  },
  {
    icon: Sparkles,
    title: "Interior Detailing",
    description: "Steam extraction, leather conditioning, and odor elimination that restores a factory-fresh cabin.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Detailing Services"
          title="Obsessive care, visible results"
          description="Every package is built around protecting your paint long-term while delivering an immediate showroom finish."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass group relative overflow-hidden rounded-2xl p-7 transition-transform hover:-translate-y-1.5"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ember/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-ember/20 to-amber/10 text-amber">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl text-white">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-smoke">{s.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
