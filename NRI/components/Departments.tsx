"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface DepartmentsProps {
  departments: ImageRecord[];
}

const defaultDepartments = [
  { name: "Computer Science", description: "Innovating the future through cutting-edge computing and AI research.", image_url: "", slug: "computer-science" },
  { name: "Business Administration", description: "Developing visionary leaders for the global business landscape.", image_url: "", slug: "business" },
  { name: "Engineering", description: "Building tomorrow's infrastructure with advanced engineering solutions.", image_url: "", slug: "engineering" },
  { name: "Medical Sciences", description: "Advancing healthcare through education, research, and innovation.", image_url: "", slug: "medical" },
  { name: "Arts & Humanities", description: "Exploring human expression, culture, and creative innovation.", image_url: "", slug: "arts" },
  { name: "Law", description: "Shaping justice and legal excellence for a better society.", image_url: "", slug: "law" },
];

export default function Departments({ departments }: DepartmentsProps) {
  const displayDepartments = departments.length > 0
    ? departments.map((d) => ({
        name: d.title || "Department",
        description: d.description || "Explore our department programs and facilities.",
        image_url: d.image_url,
        slug: d.title?.toLowerCase().replace(/\s+/g, "-") || "department",
      }))
    : defaultDepartments;

  return (
    <section id="departments" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-50/40 via-transparent to-transparent" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary-50 text-secondary-700 text-sm font-semibold mb-4">
            Our Departments
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Explore Our{" "}
            <span className="text-gradient">Academic Departments</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Choose from a wide range of departments designed to help you achieve your academic and career goals.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayDepartments.map((dept, index) => (
            <motion.div
              key={dept.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-card border border-gray-100 card-hover">
                {/* Image */}
                <div className="relative h-48 overflow-hidden image-zoom">
                  {dept.image_url ? (
                    <Image
                      src={dept.image_url}
                      alt={dept.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full premium-gradient flex items-center justify-center">
                      <Building2 className="w-16 h-16 text-white/40" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium border border-white/20">
                      Explore
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {dept.description}
                  </p>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-primary-500 hover:text-primary-600 transition-colors group/link"
                  >
                    View Details
                    <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}