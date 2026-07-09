"use client";

import { motion } from "framer-motion";
import {
  Award,
  Globe2,
  Briefcase,
  Heart,
  ArrowRight,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Academic Excellence",
    description:
      "World-class curriculum designed by industry experts and academic leaders, ensuring you receive education that meets global standards.",
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    icon: Globe2,
    title: "Global Exposure",
    description:
      "International exchange programs, global partnerships, and diverse student community preparing you for a worldwide career.",
    color: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
    textColor: "text-emerald-600",
  },
  {
    icon: Briefcase,
    title: "Career Success",
    description:
      "Dedicated placement cell, industry connections, and career counseling ensuring 95%+ placement record with top companies.",
    color: "from-purple-500 to-purple-600",
    bgLight: "bg-purple-50",
    textColor: "text-purple-600",
  },
  {
    icon: Heart,
    title: "Campus Life",
    description:
      "Vibrant campus with state-of-the-art facilities, sports complex, cultural events, and a supportive community for holistic growth.",
    color: "from-rose-500 to-rose-600",
    bgLight: "bg-rose-50",
    textColor: "text-rose-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function WhyChoose() {
  return (
    <section id="about" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-bl from-primary-50/50 to-transparent rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-gradient-to-tr from-secondary-50/30 to-transparent rounded-tr-full" />

      <div className="container-premium relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Why{" "}
            <span className="text-gradient">NRI University</span>?
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Discover what makes us a premier institution for higher education. 
            We are committed to nurturing talent and shaping future leaders.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={itemVariants}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 shadow-card card-hover border border-gray-100 h-full flex flex-col">
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl ${reason.bgLight} ${reason.textColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {reason.description}
                  </p>

                  {/* Hover Effect Line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r ${reason.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

                  {/* Learn More */}
                  <div className="mt-4 flex items-center text-sm font-semibold text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn more
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}