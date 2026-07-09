"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Award, Building2, ChevronRight } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface PlacementsProps {
  placements: ImageRecord[];
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref} className="counter-value">
      {count}{suffix}
    </span>
  );
}

const topRecruiters = [
  "Google", "Microsoft", "Amazon", "Goldman Sachs",
  "TCS", "Infosys", "Deloitte", "PwC"
];

export default function Placements({ placements }: PlacementsProps) {
  const stats = [
    { icon: DollarSign, label: "Highest Package", value: 62, suffix: " LPA", color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", text: "text-emerald-600" },
    { icon: Award, label: "Average Package", value: 18, suffix: " LPA", color: "from-blue-500 to-blue-600", bg: "bg-blue-50", text: "text-blue-600" },
    { icon: TrendingUp, label: "Placement Rate", value: 95, suffix: "%", color: "from-purple-500 to-purple-600", bg: "bg-purple-50", text: "text-purple-600" },
    { icon: Building2, label: "Recruiters", value: 200, suffix: "+", color: "from-amber-500 to-amber-600", bg: "bg-amber-50", text: "text-amber-600" },
  ];

  return (
    <section id="placements" className="section-padding premium-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/20 to-transparent" />
      </div>

      <div className="container-premium relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-secondary-400 text-sm font-semibold mb-4 border border-white/20">
            Placements
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Our{" "}
            <span className="text-gold">Placement</span> Record
          </h2>
          <p className="text-lg text-white/80 leading-relaxed">
            We take pride in our exceptional placement record with top companies 
            across the globe recruiting our talented graduates.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <div className={`inline-flex p-3 rounded-xl ${stat.bg} ${stat.text} mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-4xl font-bold text-white mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-white/70 text-sm font-medium">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Company Logos / Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold text-white mb-8 text-center">
            Our Top Recruiters
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {placements.slice(0, 8).map((placement, index) => (
              <motion.div
                key={placement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 h-24 flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all duration-300">
                  {placement.image_url ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={placement.image_url}
                        alt={placement.title || "Company"}
                        fill
                        className="object-contain p-2 brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
                        sizes="100px"
                      />
                    </div>
                  ) : (
                    <span className="text-white/60 text-sm font-semibold text-center">
                      {topRecruiters[index] || "Company"}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Placements Image Gallery */}
        {placements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16"
          >
            <h3 className="text-xl font-bold text-white mb-6 text-center">Placement Highlights</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {placements.slice(0, 4).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative h-48 rounded-2xl overflow-hidden group"
                >
                  <Image
                    src={item.image_url}
                    alt={item.title || "Placement"}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-medium text-sm">{item.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}