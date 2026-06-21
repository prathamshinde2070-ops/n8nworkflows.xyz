import type { ReactNode } from "react";
import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"} gap-4`}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-ember">
        {eyebrow}
      </span>
      <h2 className="max-w-2xl text-4xl text-white md:text-5xl">{title}</h2>
      {description && (
        <p className={`max-w-xl text-smoke ${align === "center" ? "" : ""}`}>{description}</p>
      )}
    </motion.div>
  );
}
