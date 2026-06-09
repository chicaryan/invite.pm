"use client";
import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function FloatingCTA() {
  const ref = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(() => {
    gsap.to(ref.current, {
      opacity: visible ? 1 : 0,
      y: visible ? 0 : 10,
      duration: 0.3,
      ease: "power2.out",
      pointerEvents: visible ? "auto" : "none",
    });
  }, [visible]);

  return (
    <button
      ref={ref}
      onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
      className="fixed bottom-8 right-6 z-50 opacity-0 text-sm font-medium text-white bg-background border border-border px-5 py-2.5 rounded hover:bg-white hover:text-black transition-all duration-150"
      aria-label="Book Speaker"
    >
      Book Speaker
    </button>
  );
}
