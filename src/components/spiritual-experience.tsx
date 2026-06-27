"use client";

import { motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export function SpiritualExperience() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden py-24">
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40"
          style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/d/d4/Kamakhya_Temple.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
            Discover The Divine <br /> Feminine Energy
          </h2>
          
          <div className="space-y-6 text-white/80 text-lg md:text-xl font-light leading-relaxed mb-12">
            <p>
              Maa Kamakhya represents the mythical womb of Shakti. It is a beacon of tantric traditions, where mythology and history merge seamlessly.
            </p>
            <p>
              Unlike conventional temples, there is no idol here. The object of reverence is a yoni-shaped stone over which a natural spring flows, symbolizing the creative power of the universe.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="#history" 
              className={`inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14 rounded-none`}
            >
              Explore Temple History
            </Link>
            
            <button 
              className="flex items-center gap-3 text-white hover:text-primary transition-colors group"
              onClick={() => setIsVideoModalOpen(true)}
            >
              <span className="flex items-center justify-center w-14 h-14 rounded-full border border-white/30 group-hover:border-primary transition-colors">
                <Play className="w-5 h-5 ml-1" fill="currentColor" />
              </span>
              <span className="font-medium tracking-wide uppercase text-sm">Watch Video</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-12">
          <button 
            className="absolute top-6 right-6 p-2 text-white hover:text-primary transition-colors z-50 bg-black/50 rounded-full"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="w-full max-w-6xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            <iframe 
              className="w-full h-full border-0"
              src="https://www.youtube.com/embed/nE3oPz3p5A8?autoplay=1&rel=0&showinfo=0" 
              title="Kamakhya Temple Documentary"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
