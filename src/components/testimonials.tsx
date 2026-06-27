"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    location: "New Delhi, India",
    text: "The spiritual energy at Kamakhya Temple is unmatched. During the Ambubachi Mela, the entire atmosphere was electric with devotion. Truly a life-changing experience."
  },
  {
    name: "Rajesh Kumar",
    location: "Mumbai, India",
    text: "The architecture and the history of the Nilachal hills left me spellbound. The sunset cruise on the Brahmaputra was the perfect end to our pilgrimage."
  },
  {
    name: "Elena Petrova",
    location: "Moscow, Russia",
    text: "I visited to study the tantric traditions. The local priests were welcoming and the rituals are a beautiful preservation of ancient heritage."
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-accent/10 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pilgrim Experiences
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Stories of faith, spirituality, and inner peace from devotees around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-card/50 backdrop-blur-md border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors relative group"
            >
              <Quote className="w-12 h-12 text-primary/20 absolute top-6 right-6 group-hover:text-primary/40 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-foreground/90 leading-relaxed mb-8 relative z-10 italic">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto">
                <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
