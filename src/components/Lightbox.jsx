import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
export default function Lightbox({ items, index, setIndex, onClose }) {
  const item = items[index];
  if (!item) return null;
  const move = (delta) => setIndex((index + delta + items.length) % items.length);
  return <AnimatePresence><motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <button className="lightbox-close icon-button" aria-label="Close preview" onClick={onClose}><X /></button>
    {items.length > 1 && <button className="lightbox-prev icon-button" aria-label="Previous image" onClick={e => { e.stopPropagation(); move(-1); }}><ChevronLeft /></button>}
    <motion.div className="lightbox-content" onClick={e => e.stopPropagation()} initial={{ scale: .94, y: 18 }} animate={{ scale: 1, y: 0 }} key={item.image}>
      <img src={item.image} alt={item.title || "Gallery preview"} /><div className="lightbox-caption"><strong>{item.title || "Gallery image"}</strong>{item.issuer && <span>{item.issuer} · {item.date}</span>}</div>
    </motion.div>
    {items.length > 1 && <button className="lightbox-next icon-button" aria-label="Next image" onClick={e => { e.stopPropagation(); move(1); }}><ChevronRight /></button>}
  </motion.div></AnimatePresence>;
}
