"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    key: "security",
    label: "Ethical Hacking",
    skills: [
      { name: "OWASP Top 10",                level: 90 },
      { name: "Penetration Testing",          level: 85 },
      { name: "Network Security",             level: 88 },
      { name: "Social Engineering",           level: 80 },
      { name: "Incident Response",            level: 85 },
      { name: "Secure Code Review",           level: 82 },
    ],
  },
  {
    key: "ai",
    label: "AI Tools",
    skills: [
      { name: "Prompt Engineering",           level: 95 },
      { name: "AI Orchestration (n8n, Make)", level: 85 },
      { name: "LLM Integration",              level: 88 },
      { name: "Automation Workflows",         level: 90 },
      { name: "AI-Assisted Data Analysis",    level: 87 },
      { name: "Secure AI Usage",              level: 85 },
    ],
  },
  {
    key: "frontend",
    label: "Frontend",
    skills: [
      { name: "React / Next.js",              level: 90 },
      { name: "TypeScript",                   level: 88 },
      { name: "Tailwind CSS",                 level: 92 },
      { name: "GSAP Animations",              level: 80 },
      { name: "Responsive Design",            level: 93 },
      { name: "Accessibility (a11y)",         level: 82 },
    ],
  },
  {
    key: "data",
    label: "Data & GIS",
    skills: [
      { name: "QGIS",                         level: 90 },
      { name: "Statistical Analysis",         level: 85 },
      { name: "SQL & Databases",              level: 87 },
      { name: "Data Visualization",           level: 83 },
      { name: "Python (Data)",                level: 80 },
      { name: "Data Privacy Compliance",      level: 88 },
    ],
  },
];

function SkillList({ skills }: { skills: { name: string }[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(listRef.current?.children ?? []),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }
    );
  }, [skills]);

  return (
    <div ref={listRef} className="space-y-0">
      {skills.map((s, i) => (
        <div
          key={s.name}
          className={`flex items-center justify-between py-4 ${i !== skills.length - 1 ? "border-b border-border" : ""}`}
        >
          <span className="text-sm text-muted-foreground">{s.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(headRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="section-pad divider">
      <div className="container-wide">
        <div ref={headRef}>
          <SectionLabel>Skills</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-10">
            Expertise across security, AI, and data.
          </h2>
        </div>

        <Tabs defaultValue="security">
          <TabsList className="bg-transparent border-b border-border rounded-none h-auto p-0 gap-6 mb-8 justify-start flex-wrap">
            {categories.map((c) => (
              <TabsTrigger
                key={c.key}
                value={c.key}
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:text-white text-muted-foreground bg-transparent pb-3 px-0 text-sm"
              >
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((c) => (
            <TabsContent key={c.key} value={c.key}>
              <SkillList skills={c.skills} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
