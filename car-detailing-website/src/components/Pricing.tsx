import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { detailingPackages } from "../data/content";

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Detailing Packages"
          title="Transparent pricing, no upsells"
          description="Modification builds are quoted individually based on parts and scope — book a consultation for a custom estimate."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {detailingPackages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-8 ${
                pkg.featured
                  ? "glow-ember bg-gradient-to-b from-ember/15 to-graphite border border-ember/40"
                  : "glass"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-ember to-amber px-4 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl text-white">{pkg.name}</h3>
              <p className="mt-1 text-sm text-smoke">{pkg.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="display text-4xl text-gradient">{pkg.price}</span>
              </div>
              <ul className="mt-7 flex-1 space-y-3.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-mist">
                    <Check size={16} className="mt-0.5 shrink-0 text-amber" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className={`btn-shine mt-8 inline-flex items-center justify-center rounded-md px-6 py-3.5 text-sm font-bold uppercase tracking-wide transition-colors ${
                  pkg.featured
                    ? "bg-gradient-to-r from-ember to-amber text-ink"
                    : "glass text-white hover:bg-white/10"
                }`}
              >
                Book This Package
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
