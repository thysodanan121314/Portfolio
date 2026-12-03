import { Blocks, Database, Layout, Server } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Layout, number: "01", title: "Frontend Development", text: "Creating responsive, accessible interfaces with modern web technologies." },
  { icon: Server, number: "02", title: "Backend Development", text: "Building application logic and server-side features with PHP and Laravel." },
  { icon: Blocks, number: "03", title: "REST API Development", text: "Designing clear API endpoints and connecting frontend applications to data." },
  { icon: Database, number: "04", title: "Database Design & Integration", text: "Working with relational data models and integrating SQL databases into applications." },
];

export default function Services() {
  return (
    <section className="services-section section-shell" id="what-i-do">
      <SectionHeading
        label="WHAT I LIKE TO WORK ON"
        title="Building blocks of the web."
        detail="Areas I’m exploring and developing through hands-on practice."
      />
      <div className="services-grid">
        {services.map(({ icon: Icon, number, title, text }) => (
          <article className="service-card" key={title}>
            <div className="service-card-top"><Icon size={21} /><span>{number}</span></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
