"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Heart,
} from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface FooterProps {
  logo: ImageRecord | null;
  collegeName?: string;
}

const quickLinks = [
  { href: "#about", label: "About Us" },
  { href: "#admissions", label: "Admissions" },
  { href: "#departments", label: "Departments" },
  { href: "#faculty", label: "Faculty" },
  { href: "#placements", label: "Placements" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
  { href: "#notices", label: "Notices" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer({ logo, collegeName = "NRI University" }: FooterProps) {
  return (
    <footer id="contact" className="relative bg-gray-950 text-white">
      {/* Top Wave Decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-secondary-400 to-primary-500" />

      <div className="container-premium px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* College Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white/10">
                {logo?.image_url ? (
                  <Image
                    src={logo.image_url}
                    alt={logo.title || "College Logo"}
                    fill
                    className="object-contain p-1 brightness-0 invert"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-white">
                    N
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">{collegeName}</h3>
                <p className="text-gray-400 text-sm">Excellence in Education</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">
              Empowering the next generation of leaders through world-class education, 
              innovative research, and a commitment to excellence since 1995.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">123 University Avenue, Knowledge City, India</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">+91 1800-123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">info@nriuniversity.edu.in</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-bold text-white mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-secondary-400 transition-colors duration-200 group"
                  >
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-bold text-white mb-6 text-lg">Programs</h4>
            <ul className="space-y-3">
              {[
                "Computer Science",
                "Business Administration",
                "Engineering",
                "Medical Sciences",
                "Arts & Humanities",
                "Law",
                "Research Programs",
                "Online Courses",
              ].map((program) => (
                <li key={program}>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-gray-400 hover:text-secondary-400 transition-colors duration-200 group"
                  >
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    <span className="text-sm">{program}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social & Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-bold text-white mb-6 text-lg">Connect With Us</h4>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-3 mb-8">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gray-400 hover:bg-secondary-400 hover:text-white transition-all duration-300 hover:-translate-y-1"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                );
              })}
            </div>

            {/* Google Map Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-40 bg-white/5 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-secondary-400 mx-auto mb-2" />
                <p className="text-gray-400 text-xs">Google Map</p>
                <p className="text-gray-500 text-xs mt-1">123 University Avenue</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} {collegeName}. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for education
            </div>
            <div className="flex items-center gap-6 text-xs text-gray-500">
              <Link href="#" className="hover:text-secondary-400 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-secondary-400 transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-secondary-400 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}