"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const imgRef  = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef  = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(imgRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 1.8 }
    )
    .fromTo(nameRef.current,
      { opacity: 0, y: 44 },
      { opacity: 1, y: 0, duration: 1 },
      "-=1"
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.55"
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7 },
      "-=0.5"
    );

    // Parallax only — no fade out
    gsap.to(imgRef.current, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });
  }, []);

  const go = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Full-bleed image */}
      <div ref={imgRef} className="absolute inset-0 z-0">
        <Image
          src="/BG.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
      </div>

      <div className="flex-1" />

      {/* Bottom content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
        <h1
          ref={nameRef}
          className="text-[clamp(2.8rem,9vw,7rem)] font-semibold text-white leading-[0.97] tracking-tight mb-6"
        >
          Ryan Jr. A. Chica
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-end gap-8 sm:gap-16">
          <p
            ref={subRef}
            className="text-sm md:text-base text-white/55 leading-relaxed max-w-sm"
          >
            Ethical Hacking Educator &amp; AI Systems Architect —
            helping individuals and organizations{" "}
            <span className="text-white/90">defend, build, and thrive</span>{" "}
            in the digital age.
          </p>

          <div ref={ctaRef} className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => go("#contact")}
              className="text-sm font-medium text-black bg-white px-5 py-2.5 rounded-sm hover:bg-white/90 transition-colors duration-150"
            >
              Book as Speaker
            </button>
            <button
              onClick={() => go("#teachings")}
              className="text-sm font-medium text-white/80 border border-white/25 px-5 py-2.5 rounded-sm hover:border-white/60 hover:text-white transition-all duration-150"
            >
              Explore Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
