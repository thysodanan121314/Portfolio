import { Braces } from "lucide-react";
import type { Project } from "@/lib/portfolio";

export default function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`project-visual visual-${project.visual}`} aria-hidden="true">
      {project.visual === "commerce" && (
        <div className="shop-mock">
          <div className="mock-top"><span>atelier</span><span>SHOP &nbsp; ABOUT &nbsp; BAG (0)</span></div>
          <div className="mock-shop-content">
            <div><small>MADE FOR EVERY DAY</small><b>Find your<br />everyday.</b><span>Explore the collection&nbsp; →</span></div>
            <div className="mock-product"><i /><i /><i /></div>
          </div>
        </div>
      )}
      {project.visual === "api" && (
        <div className="api-mock">
          <div className="api-top"><span>API PREVIEW</span><b>REST</b></div>
          <p><i>01</i><span className="api-key">GET</span> /api/products</p>
          <p><i>02</i>{"{"}</p>
          <p><i>03</i>&nbsp;&nbsp;<span className="api-key">data</span>: [ products ]</p>
          <p><i>04</i>&nbsp;&nbsp;<span className="api-key">status</span>: <span className="api-string">&quot;...&quot;</span></p>
          <p><i>05</i>{"}"}</p>
        </div>
      )}
      {project.visual === "team" && (
        <div className="team-mock">
          <div className="team-orbit team-orbit-one" /><div className="team-orbit team-orbit-two" />
          <div className="team-core"><Braces size={27} /></div>
          <span className="team-node team-node-one">API</span>
          <span className="team-node team-node-two">SQL</span>
          <span className="team-node team-node-three">DOCS</span>
        </div>
      )}
      {project.visual === "expense" && (
        <div className="expense-mock">
          <div className="expense-total"><span>SPENDING OVERVIEW</span><b>Daily, weekly, monthly</b><small>dashboard concept</small></div>
          <div className="expense-chart"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="expense-legend"><span>WEEK 1</span><span>WEEK 2</span><span>WEEK 3</span><span>WEEK 4</span></div>
        </div>
      )}
      <span className="visual-index">PROJECT {project.number}</span>
    </div>
  );
}
