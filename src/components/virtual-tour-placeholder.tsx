"use client";

import { motion } from "framer-motion";
import { View } from "lucide-react";
import { Button } from "@/components/ui/button";

export function VirtualTourPlaceholder() {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden border border-border/50 bg-background h-[500px] flex flex-col items-center justify-center p-8 group cursor-pointer"
        >
          {/* Placeholder Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-1000 group-hover:scale-105"
            style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/4/48/Kamakhya_Temple_-_DEV_8829.jpg')" }}
          />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors duration-500" />
          
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="w-20 h-20 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 border border-primary/50 group-hover:bg-primary/40 transition-colors">
              <View className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Virtual Temple Tour
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-md">
              Experience a 360° immersive walkthrough of the sacred Kamakhya Temple complex from anywhere in the world.
            </p>
            
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14 rounded-full shadow-lg shadow-primary/20">
              Launch Virtual Tour
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
