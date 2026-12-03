import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section className="about-section section-shell" id="about">
      <div className="about-layout">
        <div className="about-visual">
          <div className="about-image-accent" />
          <Image
            className="about-portrait"
            src="/images/about-portrait.jpg"
            alt="Thy Sodanan"
            width={1254}
            height={1254}
          />
          <span className="about-image-note">A little about me</span>
        </div>
        <div className="about-content">
          <SectionHeading label="A BIT ABOUT ME" title="Curious by nature. Builder by practice." />
          <div className="about-copy">
            <p className="about-lead">
              Hello! I&apos;m a Computer Science student passionate about building modern web applications and
              solving real-world problems through technology.
            </p>
            <p>
              I enjoy developing both frontend and backend applications, designing APIs, working with
              databases, and continuously improving my programming skills through academic and personal projects.
            </p>
            <p>
              I focus on responsive user interfaces, RESTful APIs, database integration, and practical web
              applications. My goal is to become a professional Full-Stack Developer and contribute to meaningful
              software projects.
            </p>
            <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
      <div className="about-facts">
        <div><span>01</span><p>Computer Science<br />at RUPP</p></div>
        <div><span>02</span><p>Frontend &amp; backend<br />enthusiast</p></div>
        <div><span>03</span><p>Learning through<br />real projects</p></div>
      </div>
    </section>
  );
}
