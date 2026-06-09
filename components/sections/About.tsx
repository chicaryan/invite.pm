"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 2,   suffix: "+", label: "Years in Gov't IT"  },
  { value: 20,  suffix: "+", label: "Projects Delivered" },
  { value: 500, suffix: "+", label: "Students Impacted"  },
  { value: 7,   suffix: "",  label: "Certifications"     },
];

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="label mb-6">{children}</p>;
}

export default function About() {
  const sectionRef  = useRef<HTMLElement>(null);
  const leftRef     = useRef<HTMLDivElement>(null);
  const rightRef    = useRef<HTMLDivElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(() => {
    gsap.fromTo([leftRef.current, rightRef.current],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
    );

    stats.forEach((stat, i) => {
      const el = counterRefs.current[i];
      if (!el) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stat.value, duration: 1.8, ease: "power2.out",
        onUpdate: () => { el.textContent = Math.round(obj.val).toString(); },
        scrollTrigger: { trigger: statsRef.current, start: "top 80%" },
      });
    });
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>About</SectionLabel>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div ref={leftRef}>
            <p className="text-white text-lg leading-relaxed mb-4">
              Government IT practitioner turned cybersecurity educator with hands-on experience
              securing municipal infrastructure, managing geospatial data systems, and building
              digital tools for local government units.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today I channel that government-grade experience into teaching ethical hacking
              fundamentals, AI tools mastery, and practical digital defense — making
              cybersecurity education immediately applicable for real organizations.
            </p>
          </div>

          <div ref={rightRef} className="space-y-3 text-sm text-muted-foreground">
            <div className="divider pt-4">
              <span className="text-white font-medium">Current Position</span>
            </div>
            <p>Municipal Statistician — Local Government Unit</p>
            <p>QGIS Operator — Geospatial Division</p>
            <p>IT Officer — Government Systems</p>

            <div className="divider pt-4">
              <span className="text-white font-medium">Focus Areas</span>
            </div>
            <p>Ethical Hacking &amp; Penetration Testing</p>
            <p>AI Tools Orchestration &amp; Prompt Engineering</p>
            <p>Data Privacy &amp; Secure System Design</p>
            <p>Geospatial Analytics (QGIS)</p>
          </div>
        </div>

        {/* Stats row */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-border">
          {stats.map((s, i) => (
            <div key={s.label}>
              <div className="text-3xl font-semibold text-white mb-1">
                <span ref={(el) => { counterRefs.current[i] = el; }}>0</span>{s.suffix}
              </div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
