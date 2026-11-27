import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
export default function ProjectCard({ project, onDetails }) {
  return <motion.article className="project-card" whileHover={{ y: -8 }} transition={{ duration: .3 }}>
    <button className="project-image" onClick={() => onDetails(project)} aria-label={`View details for ${project.title}`}><img src={project.image} alt={`${project.title} preview`} loading="lazy" /><span className="image-open">Explore <ArrowUpRight size={16}/></span></button>
    <div className="project-meta"><span>{project.number} / 04</span><span>{project.category}</span></div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <div className="tag-list">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
    <div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live website <ArrowUpRight size={15}/></a>}{project.github ? <a href={project.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a> : <span className="muted-link">GitHub link to be added</span>}</div>
  </motion.article>;
}
