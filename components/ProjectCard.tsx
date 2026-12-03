"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/portfolio";
import ProjectVisual from "@/components/ProjectVisual";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout
      className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
    >
      <ProjectVisual project={project} />
      <div className="project-body">
        <div className="project-title-row">
          <div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div>
          {project.status && <span className="project-status">{project.status}</span>}
        </div>
        <p className="project-description">{project.description}</p>
        <div className="tech-list">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-card-footer">
          {project.githubUrl ? (
            <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="project-link project-link-muted"><Github size={15} /> GitHub link not added</span>
          )}
          {project.demoUrl && (
            <a className="project-link project-demo-link" href={project.demoUrl} target="_blank" rel="noreferrer">
              Live Demo <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
