"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const offerings = [
  {
    num: "01",
    format: "Keynote / Workshop",
    title: "Ethical Hacking Fundamentals & Defense-in-Depth",
    desc: "From OWASP Top 10 to penetration testing methodology — learn how attackers think so you can defend smarter. Practical, hands-on, government-tested.",
    topics: ["Recon & Enumeration", "Exploitation Basics", "Defense Strategies", "Incident Response"],
  },
  {
    num: "02",
    format: "Masterclass",
    title: "Mastering Personal AI Tools Securely",
    desc: "Unlock the full power of AI assistants, automation tools, and LLM workflows while keeping your data safe. Prompt engineering, n8n, Make, and more.",
    topics: ["Prompt Engineering", "AI Workflow Automation", "Secure AI Usage", "LLM Integration"],
  },
  {
    num: "03",
    format: "Corporate Training",
    title: "Government-Grade Digital Security",
    desc: "Policies, access control, data privacy compliance, and incident management frameworks drawn from real LGU implementation experience.",
    topics: ["Data Privacy Act", "Access Control", "Policy Frameworks", "Phishing Defense"],
  },
  {
    num: "04",
    format: "Workshop",
    title: "Data Analytics & Geospatial Intelligence",
    desc: "Harness QGIS, statistical tools, and data visualization to turn raw government and organizational data into actionable intelligence.",
    topics: ["QGIS Mapping", "Statistical Analysis", "Data Visualization", "Decision Support"],
  },
];

export default function Teachings() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(listRef.current?.children ?? []),
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="teachings" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Teachings & Offerings</SectionLabel>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-white">What I teach.</h2>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="text-sm text-white underline underline-offset-4 hover:text-muted-foreground transition-colors self-start sm:self-auto"
          >
            Book a session
          </button>
        </div>

        <div ref={listRef} className="space-y-0">
          {offerings.map((o, idx) => (
            <div
              key={o.num}
              className={`grid md:grid-cols-3 gap-6 py-10 ${idx !== offerings.length - 1 ? "border-b border-border" : ""}`}
            >
              <div>
                <span className="text-xs text-muted-foreground font-mono">{o.num}</span>
                <p className="text-white font-medium mt-2 mb-1">{o.title}</p>
                <p className="text-xs text-muted-foreground">{o.format}</p>
              </div>

              <div className="md:col-span-2 space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{o.desc}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-1">
                  {o.topics.map((t) => (
                    <li key={t} className="text-xs text-muted-foreground">
                      {t}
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
