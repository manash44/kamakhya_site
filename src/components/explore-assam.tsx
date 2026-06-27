"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";

const ASSAM_PLACES = [
  {
    name: "Kaziranga National Park",
    desc: "Home of the one-horned rhinoceros.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Beauty_of_Kaziranga_National_Park.jpg/1280px-Beauty_of_Kaziranga_National_Park.jpg"
  },
  {
    name: "Majuli Island",
    desc: "The world's largest river island.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Doriya_River_of_Majuli.jpg/1280px-Doriya_River_of_Majuli.jpg"
  },
  {
    name: "Sivasagar",
    desc: "Ancient capital of the Ahom Kingdom.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/02/Sivasagar_Night_View.jpg"
  },
  {
    name: "Pobitora Wildlife Sanctuary",
    desc: "Highest density of rhinos in the world.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Indian_Rhino_in_Pobitora.jpg/1280px-Indian_Rhino_in_Pobitora.jpg"
  }
];

export function ExploreAssam() {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-5 h-5 text-primary" />
              <span className="text-primary font-mono text-sm tracking-widest uppercase">
                Beyond Kamakhya
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
              Explore Awesome Assam
            </h2>
          </div>
          <button className="flex items-center gap-2 text-primary font-medium hover:text-white transition-colors uppercase tracking-wider text-sm">
            See All Destinations <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ASSAM_PLACES.map((place, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[400px] overflow-hidden rounded-xl cursor-pointer bg-background"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                style={{ backgroundImage: `url('${place.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-xl mb-2">{place.name}</h3>
                  <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {place.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
