"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const rules = [
  {
    num: "01",
    title: "Input Validation & Sanitization",
    desc: "Never trust user input. Validate on both client and server, use allowlists, encode outputs, and parameterize all queries to prevent injection attacks.",
    severity: "Critical",
  },
  {
    num: "02",
    title: "Authentication & Access Control",
    desc: "Enforce MFA, strong password policies, and principle of least privilege. Use secure session management and revoke tokens aggressively.",
    severity: "Critical",
  },
  {
    num: "03",
    title: "Security Headers & CSP",
    desc: "Deploy Content Security Policy, HSTS, X-Frame-Options, and X-Content-Type-Options. Headers are your first line of browser-level defense.",
    severity: "High",
  },
  {
    num: "04",
    title: "Secure Communications (TLS)",
    desc: "Always use HTTPS. Configure TLS 1.3+, disable weak ciphers, implement HSTS with preloading, and validate certificates properly.",
    severity: "Critical",
  },
  {
    num: "05",
    title: "Dependency & Supply Chain Security",
    desc: "Audit third-party packages regularly. Use SCA tools, lock dependency versions, monitor CVEs, and run automated security scanning in CI/CD.",
    severity: "High",
  },
  {
    num: "06",
    title: "Audit Logging & Incident Response",
    desc: "Log all authentication events, access patterns, and anomalies. Build and test an incident response plan before you need it.",
    severity: "High",
  },
];

export default function SecurityResources() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(listRef.current?.children ?? []),
      { opacity: 0, y: 16 },
      {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="security" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Security Resources</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">
          Core defense principles.
        </h2>

        <div ref={listRef} className="space-y-0">
          {rules.map((r, idx) => (
            <div
              key={r.num}
              className={`grid md:grid-cols-3 gap-4 py-8 ${idx !== rules.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="flex items-start gap-4">
                <span className="text-xs text-muted-foreground font-mono pt-0.5">{r.num}</span>
                <div>
                  <p className="text-white text-sm font-medium">{r.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{r.severity}</p>
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
