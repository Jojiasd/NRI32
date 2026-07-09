"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, BookOpen, BedDouble, FlaskConical, Wifi, Dumbbell } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface CampusLifeProps {
  campus: ImageRecord[];
}

const campusFeatures = [
  { icon: BookOpen, label: "Library", description: "24/7 digital library with 50,000+ resources" },
  { icon: Dumbbell, label: "Sports Complex", description: "Olympic-level indoor & outdoor facilities" },
  { icon: BedDouble, label: "Hostels", description: "Modern AC hostels with premium amenities" },
  { icon: FlaskConical, label: "Labs", description: "State-of-the-art research laboratories" },
  { icon: Wifi, label: "Smart Campus", description: "High-speed WiFi across 100-acre campus" },
  { icon: Building2, label: "Auditorium", description: "2000-seat smart auditorium" },
];

export default function CampusLife({ campus }: CampusLifeProps) {
  const campusImages = campus.length > 0 ? campus : [];

  return (
    <section id="campus" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary-50/20 to-transparent" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-sm font-semibold mb-4">
            Campus Life
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Explore Our{" "}
            <span className="text-gradient">Beautiful Campus</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Spread across 100 acres of lush greenery with world-class infrastructure 
            designed for an enriching educational experience.
          </p>
        </motion.div>

        {/* Campus Images Grid */}
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6 mb-16">
          {/* Large Feature Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:row-span-2 relative rounded-3xl overflow-hidden h-[500px] md:h-auto group"
          >
            {campusImages[0]?.image_url ? (
              <Image
                src={campusImages[0].image_url}
                alt={campusImages[0].title || "Campus"}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full premium-gradient" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">Main Campus</h3>
                <p className="text-white/70">A sprawling campus with modern architecture and green spaces</p>
              </div>
            </div>
          </motion.div>

          {/* Right Grid */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            {campusImages.slice(1, 5).map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative h-48 md:h-[235px] rounded-2xl overflow-hidden group"
              >
                <Image
                  src={image.image_url}
                  alt={image.title || "Campus"}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-medium text-sm">{image.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Campus Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {campusFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group"
              >
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-card hover:shadow-premium transition-all duration-300 hover:-translate-y-1">
                  <div className="p-3 rounded-xl bg-primary-50 text-primary-500 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.label}</h3>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}