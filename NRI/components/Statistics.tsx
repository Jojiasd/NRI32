"use client";

import { motion, useInView } from "framer-motion";
import { Users, Building2, Award, BookOpen } from "lucide-react";
import { useRef, useEffect, useState } from "react";

interface StatItem {
  icon: React.ElementType;
  label: string;
  value: number;
  suffix?: string;
}

const stats: StatItem[] = [
  { icon: Users, label: "Students", value: 20000 },
  { icon: Building2, label: "Recruiters", value: 300 },
  { icon: Award, label: "Years", value: 25 },
  { icon: BookOpen, label: "Programs", value: 150 },
];

interface CounterProps {
  value: number;
  suffix?: string;
}

function AnimatedCounter({ value, suffix = "+" }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const increment = value / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl md:text-5xl font-heading font-bold text-primary-500">
        {count}
        {suffix}
      </p>
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="relative py-16 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-50/30 via-transparent to-secondary-50/30" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 mb-4">
            Excellence in Numbers
          </h2>
          <p className="text-lg text-gray-600">
            Discover the scale of our achievements and the vibrant community we've built over the years.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="stat-card group"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="p-4 rounded-2xl bg-primary-50 text-primary-500 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                  <AnimatedCounter value={stat.value} suffix="+" />
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}