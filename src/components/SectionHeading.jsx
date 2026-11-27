import React from "react";
import { motion } from "framer-motion";
export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return <motion.div className={`section-heading ${light ? "light" : ""}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .65 }}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}
  </motion.div>;
}
