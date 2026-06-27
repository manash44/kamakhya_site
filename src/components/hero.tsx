"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/9/9f/Main_temple_of_Kamakhya.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-tight mb-6">
            Visit <br /> Kamakhya
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-white/90 font-light leading-relaxed">
            One of India's most revered Shakti Peethas, situated atop the sacred Nilachal Hills overlooking the Brahmaputra River.
          </p>
        </motion.div>
      </div>

      {/* Floating Vertical Navigation */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-6 text-white/60 font-mono text-sm">
        {["Temple History", "Shakti Peetha", "Ambubachi Mela", "Sacred Architecture", "Spiritual Journey"].map((item, index) => (
          <div key={item} className="flex items-center gap-4 group cursor-pointer justify-end">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs tracking-wider">
              {item}
            </span>
            <span className={`transition-colors ${index === 2 ? "text-white font-bold" : "group-hover:text-white"}`}>
              0{index + 1}
            </span>
            {index === 2 && <div className="w-8 h-px bg-white absolute right-[-2rem]"></div>}
          </div>
        ))}
      </div>

      {/* Bottom Info Cards */}
      <div className="absolute bottom-0 w-full z-20 bg-gradient-to-t from-background via-background/90 to-transparent pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: "Sacred Shakti Peetha",
                desc: "Kamakhya Temple is one of the 51 Shakti Peethas and one of the most important pilgrimage destinations in Hinduism.",
                tag: "Pilgrimage"
              },
              {
                title: "Ambubachi Mela",
                desc: "The world-famous Ambubachi Mela attracts millions of devotees and spiritual seekers every year.",
                tag: "Festival"
              },
              {
                title: "Nilachal Hills",
                desc: "Located atop Nilachal Hill, the temple offers breathtaking panoramic views of Guwahati and the Brahmaputra River.",
                tag: "Location"
              }
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                className="border-t border-white/20 pt-6"
              >
                <p className="text-white/70 text-sm mb-6 min-h-[80px]">{card.desc}</p>
                <h3 className="text-white font-bold text-lg">{card.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
