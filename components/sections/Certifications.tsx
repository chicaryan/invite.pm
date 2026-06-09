"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const certs = [
  { title: "CCNAv7",                                                              issuer: "Cisco",                                              year: "July 2023",      area: "Networking"   },
  { title: "Creative Web Design",                                                 issuer: "Northridge Institute of Business and Technology",     year: "October 2025",   area: "Design"       },
  { title: "Data Analytics III",                                                  issuer: "Northridge Institute of Business and Technology",     year: "January 2026",   area: "Data Science" },
  { title: "Data Privacy",                                                        issuer: "National Assistant Statistician",                    year: "December 2025",  area: "Compliance"   },
  { title: "CBMS Module III",                                                     issuer: "DILG",                                               year: "November 2025",  area: "Government"   },
  { title: "LGU-PFM, Provincial Rollout & Magna Carta for Women",                 issuer: "TESDA",                                               year: "",               area: "Leadership"   },
  { title: "Working in Gender Diverse Environments",                              issuer: "TESDA",                                               year: "",               area: "Leadership"   },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(listRef.current?.children ?? []),
      { opacity: 0, x: -16 },
      {
        opacity: 1, x: 0, duration: 0.6, stagger: 0.09, ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 74%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="certifications" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Certifications</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">
          Credentials.
        </h2>

        <div ref={listRef} className="space-y-0">
          {certs.map((c, idx) => (
            <div
              key={c.title}
              className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-5 ${idx !== certs.length - 1 ? "border-b border-border" : ""}`}
            >
              <div>
                <span className="text-white text-sm font-medium">{c.title}</span>
                <span className="text-muted-foreground text-sm"> — {c.issuer}</span>
              </div>
              <div className="flex items-center gap-6 text-xs text-muted-foreground">
                <span>{c.area}</span>
                <span>{c.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
