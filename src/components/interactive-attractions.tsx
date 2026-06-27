"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ATTRACTIONS = [
  {
    name: "Kamakhya Temple",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Kamakhya_Temple.jpg",
    desc: "The main sanctum and center of Shakti worship."
  },
  {
    name: "Bhubaneswari Temple",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Kamakhya_Temple%2C_Guwahati.jpg/1280px-Kamakhya_Temple%2C_Guwahati.jpg",
    desc: "Located higher up the Nilachal Hill, offering panoramic city views."
  },
  {
    name: "Umananda Temple",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Chandrasekhar_Temple%2C_Umananda.jpg",
    desc: "The smallest inhabited river island in the midst of Brahmaputra."
  },
  {
    name: "Basistha Ashram",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Basistha_temple.jpg/1280px-Basistha_temple.jpg",
    desc: "A peaceful hermitage located at the confluence of three streams."
  },
  {
    name: "River Cruise",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Doriya_River_of_Majuli.jpg/1280px-Doriya_River_of_Majuli.jpg",
    desc: "Experience the majestic Brahmaputra river at sunset."
  },
  {
    name: "Assam State Museum",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Assam_State_Museum.jpg",
    desc: "Explore the rich cultural history and artifacts of Assam."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function InteractiveAttractions() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sacred Sites & Attractions
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Explore the temples and historical landmarks surrounding the Nilachal Hills and Guwahati.
            </p>
          </div>
          <button className="flex items-center gap-2 text-primary font-medium hover:text-white transition-colors uppercase tracking-wider text-sm">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {ATTRACTIONS.map((item, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="bg-card border-border/50 overflow-hidden group hover:border-primary/50 transition-colors cursor-pointer h-full">
                <div className="h-64 overflow-hidden relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
