"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/portfolio";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";

const filters = ["All", "Frontend", "Backend", "Full-Stack"] as const;
type ProjectFilter = (typeof filters)[number];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  return (
    <section className="projects-section section-shell" id="projects">
      <div className="projects-heading-row">
        <SectionHeading
          label="A FEW THINGS I’VE BEEN WORKING ON"
          title="Selected projects."
          detail="Academic, team, and personal ideas—each one a chance to learn by building."
        />
        <span className="project-count"><span>0{visibleProjects.length}</span> / 0{projects.length}</span>
      </div>
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button
            className={`filter-button${activeFilter === filter ? " is-active" : ""}`}
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <motion.div className="projects-grid" layout>
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </motion.div>
      {visibleProjects.length === 0 && (
        <p className="projects-empty">No projects in this category yet. More work will be added here.</p>
      )}
      <p className="projects-note">Project links will be added when public repositories or demos are available.</p>
    </section>
  );
}
