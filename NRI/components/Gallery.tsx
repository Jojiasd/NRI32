"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { ImageRecord } from "@/types/image";

interface GalleryProps {
  gallery: ImageRecord[];
}

export default function Gallery({ gallery }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasImages = gallery.length > 0;

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const navigate = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    }
  };

  const currentImage = hasImages ? gallery[currentIndex] : null;

  // Placeholder items when no images
  const placeholderItems = Array.from({ length: 8 }, (_, i) => ({
    id: `placeholder-${i}`,
    title: "",
    description: "",
    category: "gallery",
    image_url: "",
    uploaded_by: "",
    created_at: "",
  }));

  const displayImages = hasImages ? gallery : placeholderItems;

  return (
    <section id="gallery" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
            Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our{" "}
            <span className="text-gradient">Image Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore moments captured across our campus, events, and student life through our photo gallery.
          </p>
        </motion.div>

        {/* Masonry Gallery Grid */}
        <div className="masonry-grid">
          {displayImages.slice(0, 12).map((item: ImageRecord, index: number) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="masonry-item group cursor-pointer"
              onClick={() => hasImages && openLightbox(index)}
            >
              <div className={`relative rounded-2xl overflow-hidden ${
                index % 5 === 0 ? "h-96" : index % 5 === 1 ? "h-64" : index % 5 === 2 ? "h-80" : index % 5 === 3 ? "h-72" : "h-56"
              } image-zoom shadow-card`}>
                {item.image_url ? (
                  <>
                    <Image
                      src={item.image_url}
                      alt={item.title || "Gallery Image"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute top-4 right-4">
                        <Maximize2 className="w-5 h-5 text-white" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        {item.title && (
                          <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                        )}
                        {item.description && (
                          <p className="text-white/70 text-xs mt-1 line-clamp-1">{item.description}</p>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full premium-gradient flex items-center justify-center">
                    <span className="text-white/30 text-lg font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {hasImages && gallery.length > 12 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="btn-primary px-8 py-3">
              View All Photos
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => { e.stopPropagation(); navigate("prev"); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigate("next"); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              key={currentImage.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full mx-4 aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={currentImage.image_url}
                alt={currentImage.title || "Gallery Image"}
                fill
                className="object-contain rounded-2xl"
                sizes="90vw"
                priority
              />
            </motion.div>

            {/* Image Info */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center" onClick={(e) => e.stopPropagation()}>
              <p className="text-white font-medium">{currentImage.title}</p>
              {currentImage.description && (
                <p className="text-white/70 text-sm mt-1">{currentImage.description}</p>
              )}
              <p className="text-white/50 text-xs mt-2">
                {currentIndex + 1} / {gallery.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}