"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_EVENTS = [
  {
    year: "Ancient Origins",
    title: "The Myth of Sati",
    desc: "According to Kalika Purana, Kamakhya denotes the spot where Sati used to retire in secret to satisfy her amour with Shiva, and it was also the place where her yoni fell after Shiva danced with her corpse."
  },
  {
    year: "1st Millennium",
    title: "Early Tantric Center",
    desc: "The site became a renowned center of Tantrik Shaktism. Early forms of worship involved sacrifices and deep esoteric practices."
  },
  {
    year: "1565 CE",
    title: "Koch Dynasty Reconstruction",
    desc: "After being destroyed, the current structural temple was rebuilt by Chilarai of the Koch dynasty, introducing the unique Nilachal type architecture with a hemispherical dome."
  },
  {
    year: "17th Century",
    title: "Ahom Patronage",
    desc: "The Ahom kings, particularly King Shiva Singha, patronized the temple, expanding its wealth and solidifying its status as a premier pilgrimage site."
  },
  {
    year: "Modern Era",
    title: "A Global Pilgrimage Center",
    desc: "Today, it stands as a symbol of Assamese identity and a global center for the divine feminine, drawing millions during the Ambubachi Mela."
  }
];

export function InteractiveTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the central line growing down
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          }
        }
      );

      // Animate each timeline item
      const items = gsap.utils.toArray<HTMLElement>(".timeline-item");
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 50, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="history" className="py-24 bg-card relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative" ref={containerRef}>
        
        <div className="text-center mb-20">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Through the Ages
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Trace the mystical and historical journey of Maa Kamakhya Temple.
          </p>
        </div>

        {/* Central Line Background */}
        <div className="absolute left-6 md:left-1/2 top-[200px] bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
        
        {/* Animated Central Line */}
        <div 
          ref={lineRef}
          className="absolute left-6 md:left-1/2 top-[200px] bottom-0 w-[2px] bg-primary origin-top -translate-x-1/2 hidden md:block"
        />

        <div className="space-y-12 md:space-y-24">
          {TIMELINE_EVENTS.map((event, i) => (
            <div key={i} className={`timeline-item flex flex-col md:flex-row items-center justify-between w-full ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
              
              {/* Spacer for the opposite side */}
              <div className="hidden md:block w-[45%]"></div>
              
              {/* Center Dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10" />

              {/* Content Card */}
              <div className="w-full md:w-[45%] bg-background p-8 rounded-xl border border-border hover:border-primary/50 transition-colors shadow-sm">
                <span className="text-primary font-mono text-sm tracking-wider font-bold mb-2 block">
                  {event.year}
                </span>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  {event.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {event.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
