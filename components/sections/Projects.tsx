"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "LGU Secure Data Portal",
    desc: "End-to-end encrypted web portal for municipal statistical data with RBAC, audit logging, and Data Privacy Act compliance.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Security"],
    year: "2025",
    private: true,
  },
  {
    title: "GeoSecure Mapping System",
    desc: "QGIS-integrated geospatial platform for government land use planning with secure data pipelines.",
    tags: ["QGIS", "Python", "PostGIS"],
    year: "2024",
    private: true,
  },
  {
    title: "EthicalHack Toolkit Demo",
    desc: "Open-source educational toolkit demonstrating OWASP Top 10 vulnerabilities in a sandboxed environment for structured learning.",
    tags: ["Python", "Docker", "Security"],
    year: "2024",
    private: false,
    github: "#",
    demo: "#",
  },
  {
    title: "AI Automation Workflow Suite",
    desc: "Personal AI orchestration system using n8n and LLM APIs for automating data workflows and secure document processing.",
    tags: ["n8n", "OpenAI", "Make.com"],
    year: "2025",
    private: false,
    github: "#",
    demo: "#",
  },
  {
    title: "PhishGuard Awareness Platform",
    desc: "Interactive phishing simulation and awareness training platform for government employees.",
    tags: ["React", "Node.js", "Security"],
    year: "2024",
    private: true,
  },
  {
    title: "StatsDash Analytics",
    desc: "Municipal statistics dashboard with real-time data visualization and anomaly detection for government decision-makers.",
    tags: ["React", "Python", "Pandas"],
    year: "2025",
    private: true,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(listRef.current?.children ?? []),
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">
          Selected work.
        </h2>

        <div ref={listRef} className="space-y-0">
          {projects.map((p, idx) => (
            <div
              key={p.title}
              className={`grid md:grid-cols-3 gap-4 py-8 ${idx !== projects.length - 1 ? "border-b border-border" : ""}`}
            >
              <div>
                <p className="text-white text-sm font-medium">{p.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{p.year}</p>
              </div>

              <div className="md:col-span-2 space-y-3">
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex gap-3">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </span>
                  {p.private && <span className="opacity-50">Confidential</span>}
                  {!p.private && (
                    <span className="flex gap-4">
                      <a href={p.github} className="text-white hover:underline underline-offset-4">GitHub</a>
                      <a href={p.demo}   className="text-white hover:underline underline-offset-4">Live Demo</a>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
