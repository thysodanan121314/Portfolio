"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Database, Layout, Server, Wrench } from "lucide-react";
import { skillGroups } from "@/lib/portfolio";
import SectionHeading from "@/components/SectionHeading";

const skillIcons = {
  layout: Layout,
  server: Server,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="skills-section section-shell" id="skills">
      <SectionHeading
        label="TECHNICAL SKILLS"
        title="Tools for the journey."
        detail="Technologies I’m learning and using in coursework, personal projects, and collaboration."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = skillIcons[group.icon];
          return (
            <motion.article
              className="skill-group"
              key={group.category}
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div className="skill-group-head"><span className="skill-icon"><Icon size={19} /></span><h3>{group.category}</h3></div>
              <div className="skill-pills">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
