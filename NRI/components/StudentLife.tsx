"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sparkles, Music, Trophy, Palette, Microscope } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface StudentLifeProps {
  students: ImageRecord[];
}

const activities = [
  { icon: Music, label: "Cultural Events", description: "Annual fest, music, dance & drama" },
  { icon: Trophy, label: "Sports", description: "State-of-the-art sports facilities" },
  { icon: Palette, label: "Art Club", description: "Creative expression and workshops" },
  { icon: Microscope, label: "Research", description: "Student research initiatives" },
  { icon: Heart, label: "Community", description: "Social impact & volunteering" },
  { icon: Sparkles, label: "Innovation", description: "Hackathons & tech events" },
];

export default function StudentLife({ students }: StudentLifeProps) {
  const masonryImages = students.length > 0
    ? students
    : Array.from({ length: 6 }, (_, i) => ({
        id: `placeholder-${i}`,
        title: "",
        description: "",
        category: "students",
        image_url: "",
        uploaded_by: "",
        created_at: "",
      }));

  return (
    <section id="student-life" className="section-padding bg-white relative overflow-hidden">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-rose-50 text-rose-600 text-sm font-semibold mb-4">
            Student Life
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Vibrant{" "}
            <span className="text-gradient">Student Life</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Experience a vibrant campus life with endless opportunities for growth, 
            creativity, and memorable moments.
          </p>
        </motion.div>

        {/* Activities Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={activity.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group"
              >
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-primary-50 hover:border-primary-200 hover:text-primary-600 transition-all duration-300 cursor-pointer">
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600">{activity.label}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {masonryImages.slice(0, 8).map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="masonry-item group"
            >
              <div className={`relative rounded-2xl overflow-hidden ${
                index % 3 === 0 ? "h-96" : index % 3 === 1 ? "h-72" : "h-80"
              } image-zoom`}>
                {item.image_url ? (
                  <Image
                    src={item.image_url}
                    alt={item.title || "Student Life"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full premium-gradient flex items-center justify-center">
                    <Heart className="w-12 h-12 text-white/30" />
                  </div>
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white font-bold text-lg">{item.title || "Campus Moments"}</h3>
                    {item.description && (
                      <p className="text-white/80 text-sm mt-1 line-clamp-2">{item.description}</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}