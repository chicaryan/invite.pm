"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { label: "About",     href: "#about"     },
  { label: "Journey",   href: "#journey"   },
  { label: "Skills",    href: "#skills"    },
  { label: "Teachings", href: "#teachings" },
  { label: "Gallery",   href: "#gallery"   },
  { label: "Contact",   href: "#contact"   },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    gsap.to(navRef.current, {
      backgroundColor: "rgba(10,10,10,0.96)",
      backdropFilter: "blur(14px)",
      borderBottomColor: "rgba(255,255,255,0.06)",
      scrollTrigger: {
        trigger: "#hero",
        start: "80% top",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 inset-x-0 z-50 border-b border-transparent transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 md:px-10 h-16">

        {/* Desktop links — left */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-sm text-white/50 hover:text-white transition-colors duration-150"
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA — right */}
        <button
          onClick={() => go("#contact")}
          className="hidden md:block text-xs font-medium text-white border border-white/20 px-4 py-1.5 rounded-sm hover:bg-white hover:text-black transition-all duration-150"
        >
          Book Speaker
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/50 hover:text-white transition-colors ml-auto"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-6 py-5 flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-sm text-white/50 hover:text-white py-2.5 text-left transition-colors"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="mt-3 text-sm font-medium text-white border border-white/20 px-4 py-2.5 rounded-sm text-left hover:bg-white hover:text-black transition-all"
          >
            Book Speaker
          </button>
        </div>
      )}
    </nav>
  );
}
