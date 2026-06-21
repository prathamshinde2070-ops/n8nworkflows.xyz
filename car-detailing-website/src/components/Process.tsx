import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { processSteps } from "../data/content";

export default function Process() {
  return (
    <section id="process" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Our Process"
          title="From intake to keys-back, fully transparent"
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {processSteps.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col items-start gap-3"
            >
              <span className="display flex h-16 w-16 items-center justify-center rounded-full glass text-2xl text-gradient">
                {p.step}
              </span>
              <h3 className="mt-2 text-xl text-white">{p.title}</h3>
              <p className="text-sm leading-relaxed text-smoke">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
