"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

const VIDEOS = [
  {
    title: "Pilgrimage Stories",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Kamakhya_Temple_Guwahati.jpg/1280px-Kamakhya_Temple_Guwahati.jpg",
    videoId: "x7Y_Nga3cgg",
    duration: "4:20",
    desc: "A cinematic documentary on the significance of the Nilachal Hills."
  },
  {
    title: "Temple Rituals & Aarti",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Basistha_temple.jpg/1280px-Basistha_temple.jpg",
    videoId: "X5yAfDTrNeY",
    duration: "6:15",
    desc: "Experience the divine evening Aarti and ancient traditions."
  },
  {
    title: "Festival Highlights",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Durga_Puja_Kamakhya.jpg/1280px-Durga_Puja_Kamakhya.jpg",
    videoId: "NrGWQmfkcSY",
    duration: "3:45",
    desc: "Witness the grand celebrations of the Ambubachi Mela."
  }
];

export function VideoExperience() {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const mainVideo = VIDEOS[selectedVideoIndex];

  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Experience Kamakhya <br /> Like Never Before
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            Immerse yourself in the divine aura through our curated cinematic experiences.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Video */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 relative group rounded-2xl overflow-hidden h-[400px] lg:h-[600px] bg-neutral-900"
          >
            {isPlaying ? (
              <iframe 
                className="w-full h-full border-0"
                src={`https://www.youtube.com/embed/${mainVideo.videoId}?autoplay=1&rel=0&showinfo=0`} 
                title={mainVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <div 
                className="absolute inset-0 cursor-pointer"
                onClick={() => setIsPlaying(true)}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('${mainVideo.image}')` }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                    <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 pointer-events-none">
                  <span className="bg-primary/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                    Featured
                  </span>
                  <h3 className="text-3xl font-bold text-white mb-2">{mainVideo.title}</h3>
                  <p className="text-white/80 max-w-md">{mainVideo.desc}</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Sidebar Videos */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {VIDEOS.map((video, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative h-full min-h-[180px] rounded-2xl overflow-hidden group cursor-pointer border-2 ${selectedVideoIndex === idx ? 'border-primary' : 'border-transparent'}`}
                onClick={() => {
                  setSelectedVideoIndex(idx);
                  setIsPlaying(true);
                }}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${video.image}')` }}
                />
                <div className={`absolute inset-0 transition-colors duration-300 ${selectedVideoIndex === idx ? 'bg-black/20' : 'bg-black/50 group-hover:bg-black/30'}`} />
                
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <div className={`w-10 h-10 backdrop-blur-md rounded-full flex items-center justify-center transition-colors ${selectedVideoIndex === idx ? 'bg-primary' : 'bg-white/20 group-hover:bg-primary'}`}>
                      <Play className="w-4 h-4 text-white ml-0.5" fill="currentColor" />
                    </div>
                    <span className="text-xs font-mono text-white/80 bg-black/40 px-2 py-1 rounded">
                      {video.duration}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                    {video.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
