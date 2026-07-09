"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface EventsProps {
  events: ImageRecord[];
}

interface EventItem {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  created_at: string;
}

const defaultEvents: EventItem[] = [
  { id: "1", title: "Annual Tech Summit 2026", description: "Join us for the biggest technology conference featuring industry leaders, workshops, and networking opportunities.", image_url: "", category: "latest-events", created_at: "2026-03-15" },
  { id: "2", title: "International Cultural Fest", description: "Celebrate diversity with performances from 20+ countries, food festival, and art exhibitions.", image_url: "", category: "latest-events", created_at: "2026-04-20" },
  { id: "3", title: "Research Symposium", description: "Showcasing groundbreaking research by faculty and students across all departments.", image_url: "", category: "latest-events", created_at: "2026-05-10" },
  { id: "4", title: "Sports Championship", description: "Annual inter-college sports tournament with 15+ sporting events.", image_url: "", category: "latest-events", created_at: "2026-06-05" },
];

export default function Events({ events }: EventsProps) {
  const displayEvents: EventItem[] = events.length > 0
    ? events.map((e) => ({
        id: e.id,
        title: e.title,
        description: e.description,
        image_url: e.image_url,
        category: e.category,
        created_at: e.created_at,
      }))
    : defaultEvents;

  return (
    <section id="events" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-secondary-50/30 via-transparent to-transparent" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary-50 text-secondary-700 text-sm font-semibold mb-4">
            Latest Events
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Upcoming{" "}
            <span className="text-gradient">Events</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Stay connected with the vibrant campus life through our exciting events, 
            conferences, and cultural activities.
          </p>
        </motion.div>

        <div className="space-y-6">
          {displayEvents.slice(0, 6).map((event, index) => {
            const eventDate = new Date(event.created_at);
            const month = eventDate.toLocaleString("default", { month: "short" });
            const day = eventDate.getDate();

            return (
              <motion.div
                key={event.id || index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="group bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-premium transition-all duration-500 overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    {/* Date Badge */}
                    <div className="md:w-24 flex md:flex-col items-center justify-center p-4 md:p-6 bg-gradient-to-b from-primary-50 to-primary-100">
                      <span className="text-sm font-bold text-primary-500 uppercase">{month}</span>
                      <span className="text-3xl md:text-4xl font-bold text-primary-500">{day}</span>
                    </div>

                    {/* Event Image */}
                    {event.image_url ? (
                      <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0">
                        <Image
                          src={event.image_url}
                          alt={event.title || "Event"}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 192px"
                        />
                      </div>
                    ) : null}

                    {/* Event Details */}
                    <div className="flex-1 p-6 md:p-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-500 transition-colors">
                        {event.title || "University Event"}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {event.description || "Join us for this exciting event."}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{eventDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          <span>10:00 AM</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" />
                          <span>Main Campus Auditorium</span>
                        </div>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="flex md:flex-col items-center justify-center p-6 border-t md:border-t-0 md:border-l border-gray-100">
                      <Link
                        href="#"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-50 text-primary-600 font-medium text-sm hover:bg-primary-500 hover:text-white transition-all duration-300"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="#"
            className="inline-flex items-center gap-2 btn-primary px-8 py-3"
          >
            View All Events
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}