"use client";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "./About";

gsap.registerPlugin(ScrollTrigger);

const images = [
  { src: "/1.jpg",   span: "row-span-2" },
  { src: "/2.jpg",   span: "" },
  { src: "/3.jpg",   span: "" },
  { src: "/4.jpg",   span: "row-span-2" },
  { src: "/5.jpg",   span: "" },
  { src: "/6.jpg",   span: "" },
  { src: "/7.jpg",   span: "row-span-2" },
  { src: "/8.jpg",   span: "" },
  { src: "/9.jpg",   span: "" },
  { src: "/10.jpg",  span: "row-span-2" },
  { src: "/12.jpg",  span: "" },
  { src: "/13.jpg",  span: "" },
  { src: "/14.jpg",  span: "row-span-2" },
  { src: "/15.jpg",  span: "" },
  { src: "/473166916_122155310900330982_6517114672202787567_n.jpg", span: "" },
];

export default function Gallery() {
  const sectionRef  = useRef<HTMLElement>(null);
  const gridRef     = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      Array.from(gridRef.current?.children ?? []),
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        stagger: { amount: 0.8, from: "start" },
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      }
    );
  }, []);

  const prev = () => setActive(a => (a === null ? null : (a - 1 + images.length) % images.length));
  const next = () => setActive(a => (a === null ? null : (a + 1) % images.length));

  return (
    <section ref={sectionRef} id="gallery" className="section-pad divider">
      <div className="container-wide">
        <SectionLabel>Gallery</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-12">
          In the field.
        </h2>

        {/* Masonry-style grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-2"
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden cursor-pointer group bg-white/5 ${img.span}`}
            >
              <Image
                src={img.src}
                alt={`Gallery image ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setActive(null)}
        >
          {/* Close */}
          <button
            onClick={() => setActive(null)}
            className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors z-10 p-2"
            aria-label="Previous"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-4xl mx-16 md:mx-24 aspect-[4/3]"
            onClick={e => e.stopPropagation()}
          >
            <Image
              src={images[active].src}
              alt={`Gallery image ${active + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors z-10 p-2"
            aria-label="Next"
          >
            <ChevronRight className="w-7 h-7" />
          </button>

          {/* Counter */}
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-white/40 tracking-widest">
            {active + 1} / {images.length}
          </span>
        </div>
      )}
    </section>
  );
}
