"use client";

import { PencilLine, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import type { GalleryImage } from "@/lib/images";

interface ImageCardProps {
  image: GalleryImage;
  role: "admin" | "student";
  onEdit?: (image: GalleryImage) => void;
  onDelete?: (image: GalleryImage) => void;
}

export function ImageCard({ image, role, onEdit, onDelete }: ImageCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img src={image.image_url} alt={image.title} className="h-full w-full object-cover transition duration-300 hover:scale-105" />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{image.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{image.description}</p>
          </div>
          {role === "admin" ? (
            <div className="flex gap-2">
              <Button type="button" variant="ghost" className="rounded-xl p-2" onClick={() => onEdit?.(image)}>
                <PencilLine className="h-4 w-4" />
              </Button>
              <Button type="button" variant="destructive" className="rounded-xl p-2" onClick={() => onDelete?.(image)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-sm text-gray-500">
          <span>By {image.uploader_name ?? "Admin"}</span>
          <span>{new Date(image.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </article>
  );
}