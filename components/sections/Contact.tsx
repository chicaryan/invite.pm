"use client";
import { useRef, useState, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const EJS_SERVICE  = "service_572z1bg";
const EJS_TEMPLATE = "template_1gbd7jk";
const EJS_PUBLIC   = "GAnBFGTa2LrWrrbtS";

emailjs.init(EJS_PUBLIC);

const engagementTypes = [
  "Keynote Speaker",
  "Workshop Training",
  "Corporate Program",
  "Consultation",
  "Other",
];


const RATE_LIMIT    = 3;
const RATE_WINDOW   = 10 * 60 * 1000;
const STORAGE_KEY   = "contact_attempts";

function checkRateLimit(): { allowed: boolean; remaining: number } {
  try {
    const raw   = localStorage.getItem(STORAGE_KEY);
    const now   = Date.now();
    const times: number[] = raw ? JSON.parse(raw) : [];
    const recent = times.filter((t) => now - t < RATE_WINDOW);
    if (recent.length >= RATE_LIMIT) return { allowed: false, remaining: 0 };
    recent.push(now);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
    return { allowed: true, remaining: RATE_LIMIT - recent.length };
  } catch {
    return { allowed: true, remaining: RATE_LIMIT };
  }
}

function sanitize(value: string, maxLen: number): string {
  return value.replace(/<[^>]*>/g, "").trim().slice(0, maxLen);
}

// Basic email format check
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const colsRef    = useRef<HTMLDivElement>(null);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [form, setForm] = useState({
    from_name:       "",
    from_email:      "",
    engagement_type: "Keynote Speaker",
    message:         "",
    honeypot:        "", // hidden — bots fill this, humans don't
  });

  useGSAP(() => {
    gsap.fromTo(
      Array.from(colsRef.current?.children ?? []),
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      }
    );
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 1. Honeypot check — bot filled the hidden field
    if (form.honeypot) return;

    // 2. Rate limit check
    const { allowed } = checkRateLimit();
    if (!allowed) {
      setError("Too many submissions. Please wait 10 minutes before trying again.");
      return;
    }

    // 3. Sanitize inputs
    const name    = sanitize(form.from_name,  80);
    const email   = sanitize(form.from_email, 100);
    const message = sanitize(form.message,    1000);
    const type    = sanitize(form.engagement_type, 50);

    // 4. Validate
    if (!name || name.length < 2) {
      setError("Please enter a valid full name.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!message || message.length < 10) {
      setError("Message must be at least 10 characters.");
      return;
    }

    setLoading(true);
    const payload = {
      from_name:       name,
      from_email:      email,
      email:           email,
      title:           type,
      engagement_type: type,
      message:         message,
    };

    try {
      await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, payload);
      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : JSON.stringify(err);
      console.error("EmailJS error:", msg);
      setError("Failed to send. Please email directly at chicaryan84@gmail.com");
    } finally {
      setLoading(false);
    }
  }, [form]);

  return (
    <section ref={sectionRef} id="contact" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Contact</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">
          Let&apos;s connect.
        </h2>

        <div ref={colsRef} className="grid md:grid-cols-2 gap-16">

          {/* Left info */}
          <div className="space-y-10">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Speaking Engagements</p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {[
                  "Ethical Hacking & Cybersecurity Awareness",
                  "AI Tools Mastery for Organizations",
                  "Government-Grade Digital Security",
                  "Data Analytics & Geospatial Intelligence",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-white/20 select-none">—</span>{item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Direct Contact</p>
              <a href="mailto:chicaryan84@gmail.com" className="block text-sm text-white/70 hover:text-white transition-colors duration-150">
                chicaryan84@gmail.com
              </a>
              <a href="tel:+639935724969" className="block text-sm text-white/70 hover:text-white transition-colors duration-150">
                +63 993 572 4969
              </a>
              <p className="text-xs text-muted-foreground pt-1">Philippines-based · Remote available</p>
            </div>
          </div>

          {/* Right form */}
          <div>
            {submitted ? (
              <div className="py-16">
                <p className="text-white font-medium text-lg mb-2">Message received.</p>
                <p className="text-sm text-muted-foreground">I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-0">

                {/* Honeypot — hidden from humans, bots fill it */}
                <div aria-hidden="true" className="absolute opacity-0 pointer-events-none h-0 overflow-hidden">
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => setForm(f => ({ ...f, honeypot: e.target.value }))}
                  />
                </div>

                <div className="border-b border-border py-4">
                  <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-2">
                    Full Name <span className="text-white/20 normal-case tracking-normal">(max 80 chars)</span>
                  </label>
                  <input
                    required type="text"
                    maxLength={80}
                    value={form.from_name}
                    onChange={(e) => setForm(f => ({ ...f, from_name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/20 focus:outline-none"
                  />
                </div>

                <div className="border-b border-border py-4">
                  <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-2">Email Address</label>
                  <input
                    required type="email"
                    maxLength={100}
                    value={form.from_email}
                    onChange={(e) => setForm(f => ({ ...f, from_email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/20 focus:outline-none"
                  />
                </div>

                <div className="border-b border-border py-4">
                  <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-2">Engagement Type</label>
                  <select
                    value={form.engagement_type}
                    onChange={(e) => setForm(f => ({ ...f, engagement_type: e.target.value }))}
                    className="w-full bg-[#0a0a0a] text-sm text-white focus:outline-none cursor-pointer"
                  >
                    {engagementTypes.map((t) => (
                      <option key={t} value={t} className="bg-[#0a0a0a] text-white">{t}</option>
                    ))}
                  </select>
                </div>

                <div className="border-b border-border py-4">
                  <label className="block text-xs text-muted-foreground uppercase tracking-widest mb-2">
                    Message <span className="text-white/20 normal-case tracking-normal">(max 1000 chars)</span>
                  </label>
                  <textarea
                    required rows={5}
                    maxLength={1000}
                    value={form.message}
                    onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about your event, audience, and goals..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/20 focus:outline-none resize-none"
                  />
                  <p className="text-xs text-white/20 text-right mt-1">{form.message.length}/1000</p>
                </div>

                {error && <p className="text-xs text-red-400 pt-4">{error}</p>}

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="text-sm font-medium text-black bg-white px-7 py-3 rounded-sm hover:bg-white/90 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending…" : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
