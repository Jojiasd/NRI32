"use client";

import { motion } from "framer-motion";
import { Calendar, Download, FileText, Bell, ExternalLink } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface NoticeBoardProps {
  notices: ImageRecord[];
}

const defaultNotices = [
  { id: "1", title: "Admission Open 2026-27", description: "Applications are now open for undergraduate and postgraduate programs for the academic year 2026-27.", created_at: "2026-01-15", image_url: "", category: "notices" },
  { id: "2", title: "Exam Schedule - Spring Semester", description: "The examination schedule for the spring semester has been published. Check your department notice board.", created_at: "2026-02-01", image_url: "", category: "notices" },
  { id: "3", title: "Holiday List 2026", description: "The official holiday calendar for the academic year 2026 has been released.", created_at: "2026-01-10", image_url: "", category: "notices" },
  { id: "4", title: "Scholarship Applications", description: "Merit-based and need-based scholarship applications are now open. Apply before the deadline.", created_at: "2026-02-15", image_url: "", category: "notices" },
  { id: "5", title: "Campus Placement Drive", description: "Top companies visiting campus for placements. Register with the placement cell.", created_at: "2026-03-01", image_url: "", category: "notices" },
];

export default function NoticeBoard({ notices }: NoticeBoardProps) {
  const displayNotices = notices.length > 0
    ? notices.map((n) => ({
        id: n.id,
        title: n.title,
        description: n.description,
        created_at: n.created_at,
        image_url: n.image_url,
        category: n.category,
      }))
    : defaultNotices;

  return (
    <section id="notices" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-50/30 to-transparent" />

      <div className="container-premium relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left - Section Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-amber-50 text-amber-600 text-sm font-semibold mb-4">
              Notice Board
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 mb-6">
              Latest{" "}
              <span className="text-gradient">Notices</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Stay updated with the latest announcements, circulars, and important 
              information from the university administration.
            </p>

            {/* Bell Icon Animation */}
            <div className="hidden lg:block">
              <div className="w-24 h-24 rounded-3xl bg-primary-50 flex items-center justify-center">
                <Bell className="w-12 h-12 text-primary-500 animate-pulse-soft" />
              </div>
            </div>
          </motion.div>

          {/* Right - Notice List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {displayNotices.slice(0, 6).map((notice, index) => {
              const noticeDate = new Date(notice.created_at);
              return (
                <motion.div
                  key={notice.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-premium transition-all duration-300 p-6">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="hidden sm:flex w-12 h-12 rounded-xl bg-primary-50 text-primary-500 items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <FileText className="w-6 h-6" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-500 transition-colors">
                              {notice.title || "Notice"}
                            </h3>
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {notice.description || ""}
                            </p>
                          </div>

                          {/* Download Button */}
                          <button className="flex-shrink-0 p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:bg-primary-50 hover:text-primary-500 transition-all duration-300">
                            <Download className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Date */}
                        <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>
                            {noticeDate.toLocaleDateString("en-US", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {displayNotices.length > 6 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center pt-4"
              >
                <button className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-600 transition-colors">
                  View All Notices
                  <ExternalLink className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}