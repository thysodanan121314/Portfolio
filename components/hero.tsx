"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";
import profile from "@/config/profile";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [firstName, ...lastName] = profile.name.split(" ");

  return (
    <section className="hero-section page-shell" id="home">
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE · WEB DEVELOPMENT</p>
        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1>{firstName} <span>{lastName.join(" ")}</span><span>.</span></h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-intro">
          I&apos;m passionate about building modern web applications and solving real-world problems through
          technology. I enjoy working across the stack, from thoughtful interfaces to APIs and databases.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={profile.social.github} target="_blank" rel="noreferrer">
            View My Projects <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#about">
            About Me <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="social-links" aria-label="Social profiles">
          {profile.social.github ? (
            <a className="social-link" href={profile.social.github} target="_blank" rel="noreferrer">
              <Github size={17} aria-hidden="true" /> GitHub
            </a>
          ) : (
            <span className="social-link social-placeholder"><Github size={17} aria-hidden="true" /> GitHub <small>add link</small></span>
          )}
          {profile.social.linkedin ? (
            <a className="social-link" href={profile.social.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={17} aria-hidden="true" /> LinkedIn
            </a>
          ) : (
            <span className="social-link social-placeholder"><Linkedin size={17} aria-hidden="true" /> LinkedIn <small>add link</small></span>
          )}
        </div>
      </motion.div>

      <motion.div
        className="hero-art"
        aria-label={`${profile.name} profile portrait`}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
      >
        <div className="hero-blob hero-blob-one" />
        <div className="hero-blob hero-blob-two" />
        <div className="hero-sparkle"><Sparkles size={19} /></div>
        <div className="portrait-frame">
          <Image
            className="hero-portrait"
            src="/images/thy-sodanan.png"
            alt="Portrait of Thy Sodanan"
            width={768}
            height={1033}
            priority
          />
        </div>
        <div className="floating-chip chip-react">{"< />"} <span>Full-stack learner</span></div>
        <div className="hero-art-caption"><span /> learning by building</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  );
}
