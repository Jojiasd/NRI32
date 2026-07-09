"use client";

import { motion } from "framer-motion";
import { Code2, Briefcase, FlaskConical, Palette, ArrowRight } from "lucide-react";
import Link from "next/link";

const programs = [
  {
    icon: Code2,
    title: "Engineering",
    description: "Cutting-edge technology and innovation programs",
    href: "#",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Briefcase,
    title: "Management",
    description: "Leadership and business excellence programs",
    href: "#",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: FlaskConical,
    title: "Sciences",
    description: "Research-driven science and research programs",
    href: "#",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Palette,
    title: "Arts",
    description: "Creative and humanities programs",
    href: "#",
    color: "from-orange-500 to-orange-600",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary-50 text-secondary-700 text-sm font-semibold mb-4">
            Academic Programs
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our Premier <span className="text-gradient">Programs</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore our diverse range of undergraduate and postgraduate programs
            designed to equip you with the skills for tomorrow's world.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={program.href} className="block group">
                  <div className="relative bg-white rounded-2xl p-8 shadow-card hover:shadow-premium transition-all duration-500 h-full border border-gray-100">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${program.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-500 transition-colors">
                      {program.title}
                    </h3>

                    <p className="text-gray-600 mb-4">
                      {program.description}
                    </p>

                    <div className="flex items-center text-primary-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Learn more</span>
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}