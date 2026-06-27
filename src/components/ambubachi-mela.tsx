"use client";

import { motion } from "framer-motion";

export function AmbubachiMela() {
  return (
    <section id="festivals" className="relative py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-primary font-mono text-sm tracking-widest uppercase mb-4">
                The Great Festival
              </h4>
              <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                Ambubachi <br /> Mela
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                The Ambubachi Mela is the most important festival of the Kamakhya Temple, celebrated annually during the monsoon season. It marks the yearly menstruation course of goddess Kamakhya.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                During this time, the temple remains closed for three days as it is believed the Mother Earth becomes unclean. On the fourth day, the temple doors are reopened to devotees with great fanfare.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-8 border-t border-border/50 pt-8 mt-8"
            >
              <div>
                <h5 className="font-heading text-4xl font-bold text-foreground mb-2">2.5M+</h5>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Annual Devotees</p>
              </div>
              <div>
                <h5 className="font-heading text-4xl font-bold text-foreground mb-2">3 Days</h5>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Sacred Silence</p>
              </div>
            </motion.div>
          </div>

          {/* Right Image Gallery (Masonry style placeholder) */}
          <div className="grid grid-cols-2 gap-4 h-[600px]">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 pt-12"
            >
              <div 
                className="h-[60%] rounded-2xl bg-cover bg-center shadow-lg"
                style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Kamakhya_Temple%2C_Guwahati.jpg/1280px-Kamakhya_Temple%2C_Guwahati.jpg')" }}
              />
              <div 
                className="h-[40%] rounded-2xl bg-cover bg-center shadow-lg"
                style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/d/d4/Kamakhya_Temple.jpg')" }}
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4 pb-12"
            >
              <div 
                className="h-[40%] rounded-2xl bg-cover bg-center shadow-lg"
                style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/c/c6/Kamakhya.jpg')" }}
              />
              <div 
                className="h-[60%] rounded-2xl bg-cover bg-center shadow-lg"
                style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/0/01/Kamakhya1.JPG')" }}
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
