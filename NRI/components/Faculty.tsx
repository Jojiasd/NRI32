"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Quote } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface FacultyProps {
  faculty: ImageRecord[];
}

const defaultFaculty = [
  { name: "Dr. Rajesh Sharma", department: "Computer Science", designation: "Professor & HOD", image_url: "" },
  { name: "Dr. Priya Patel", department: "Business Administration", designation: "Dean", image_url: "" },
  { name: "Prof. Amit Singh", department: "Engineering", designation: "Professor", image_url: "" },
  { name: "Dr. Sneha Reddy", department: "Medical Sciences", designation: "Professor & HOD", image_url: "" },
  { name: "Dr. Vikram Gupta", department: "Arts & Humanities", designation: "Associate Professor", image_url: "" },
  { name: "Prof. Neha Kapoor", department: "Law", designation: "Professor", image_url: "" },
  { name: "Dr. Arjun Nair", department: "Computer Science", designation: "Assistant Professor", image_url: "" },
  { name: "Dr. Meera Desai", department: "Engineering", designation: "Professor", image_url: "" },
];

export default function Faculty({ faculty }: FacultyProps) {
  const displayFaculty = faculty.length > 0
    ? faculty.map((f) => ({
        name: f.title || "Faculty Member",
        department: f.description?.split("|")[0]?.trim() || "Department",
        designation: f.description?.split("|")[1]?.trim() || "Professor",
        image_url: f.image_url,
      }))
    : defaultFaculty;

  // If still empty after mapping, use defaults
  const finalFaculty = displayFaculty.length > 0 ? displayFaculty : defaultFaculty;

  return (
    <section id="faculty" className="section-padding bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-primary-50/30 to-transparent rounded-tl-full" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
            Our Faculty
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Meet Our{" "}
            <span className="text-gradient">Expert Faculty</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Learn from distinguished professors, industry experts, and researchers dedicated to your success.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {finalFaculty.slice(0, 8).map((member, index) => (
            <motion.div
              key={member.name + index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-card border border-gray-100 card-hover">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  {member.image_url ? (
                    <Image
                      src={member.image_url}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full premium-gradient flex items-center justify-center">
                      <GraduationCap className="w-20 h-20 text-white/30" />
                    </div>
                  )}
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-500/80 via-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <Quote className="w-6 h-6 text-white/80" />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary-500 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-1">{member.department}</p>
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary-50 text-secondary-700 text-xs font-medium">
                    {member.designation}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}