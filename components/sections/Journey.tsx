"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "Municipal Statistician",
    org: "Local Government Unit",
    period: "2025 – 2026",
    points: [
      "Managed and secured municipal data repositories",
      "Applied statistical analysis for government decision-making",
      "Built data pipelines ensuring integrity and confidentiality",
      "Trained staff on secure data handling protocols",
    ],
  },
  {
    role: "QGIS Operator",
    org: "Geospatial Division",
    period: "2024 – 2026",
    points: [
      "Operated geospatial systems for land and resource mapping",
      "Secured GIS databases from unauthorized access",
      "Developed geospatial analytics dashboards",
      "Coordinated with national agencies on data standards",
    ],
  },
  {
    role: "IT Officer",
    org: "Government Systems Division",
    period: "2024 – 2026",
    points: [
      "Administered and hardened government IT infrastructure",
      "Implemented cybersecurity policies and access controls",
      "Led incident response for digital security threats",
      "Deployed secure government web and data systems",
    ],
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(listRef.current?.children ?? []),
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.18, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="journey" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Professional Journey</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">
          Built on real systems.
        </h2>

        <div ref={listRef} className="space-y-0">
          {experiences.map((exp, idx) => (
            <div
              key={exp.role}
              className={`grid md:grid-cols-3 gap-6 py-10 ${idx !== experiences.length - 1 ? "border-b border-border" : ""}`}
            >
              {/* Left — role + meta */}
              <div>
                <p className="text-white font-medium mb-1">{exp.role}</p>
                <p className="text-sm text-muted-foreground">{exp.org}</p>
                <p className="text-xs text-muted-foreground mt-1">{exp.period}</p>
              </div>

              {/* Right — bullet points */}
              <div className="md:col-span-2">
                <ul className="space-y-2">
                  {exp.points.map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex gap-3">
                      <span className="text-border select-none mt-0.5">—</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
