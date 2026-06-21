import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import BeforeAfter from "./BeforeAfter";
import { galleryItems } from "../data/content";

const gradients = [
  "from-ember/30 via-ink to-ink",
  "from-electric/25 via-ink to-ink",
  "from-amber/25 via-ink to-ink",
  "from-ember/20 via-graphite to-ink",
  "from-electric/20 via-graphite to-ink",
  "from-amber/20 via-graphite to-ink",
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="The Results"
          title="Drag the slider. See the difference."
          description="A single pass of paint correction and ceramic coating reveals the finish underneath years of neglect."
        />

        <div className="mt-14">
          <BeforeAfter />
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${gradients[i % gradients.length]}`}
            >
              <div className="absolute inset-0 grid-overlay opacity-25 transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-amber">
                    {g.tag}
                  </span>
                  <h3 className="mt-1 text-xl text-white">{g.label}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
