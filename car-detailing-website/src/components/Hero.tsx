import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import CarSilhouette from "./CarSilhouette";
import { stats } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 grid-overlay noise-mask opacity-60" />
      <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-ember/20 blur-[140px]" />
      <div className="absolute top-40 right-0 h-[400px] w-[400px] rounded-full bg-electric/10 blur-[120px]" />
      <div className="absolute inset-x-0 bottom-0 h-40 speed-lines opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center text-center"
        >
          <span className="glass flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber">
            <Sparkles size={14} /> Detailing &amp; Performance Workshop
          </span>

          <h1 className="mt-7 text-4xl leading-[0.95] text-white sm:text-6xl md:text-8xl">
            Precision Detailing.
            <br />
            <span className="text-gradient">Engineered Modifications.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base text-smoke md:text-lg">
            From paint correction and ceramic coatings to full performance builds — APEX
            transforms your car into a showroom-grade machine, built by obsessive
            craftsmen who treat every vehicle like their own.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#booking"
              className="btn-shine glow-ember inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-ember to-amber px-8 py-4 text-sm font-bold uppercase tracking-wide text-ink"
            >
              Book Your Build <ArrowRight size={18} />
            </a>
            <a
              href="#gallery"
              className="glass inline-flex items-center gap-2 rounded-md px-8 py-4 text-sm font-bold uppercase tracking-wide text-white"
            >
              View Our Work
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-smoke">
            <ShieldCheck size={16} className="text-electric" />
            Insured workshop · Certified technicians · 5-year coating warranty
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <CarSilhouette className="w-full drop-shadow-[0_0_60px_rgba(255,59,48,0.25)]" />
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass flex flex-col items-center gap-1 px-4 py-6"
            >
              <span className="display text-3xl text-gradient md:text-4xl">{s.value}</span>
              <span className="text-xs uppercase tracking-widest text-smoke">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
