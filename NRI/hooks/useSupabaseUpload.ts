"use client";

import { useState, useCallback } from "react";
import { createClientSupabase } from "@/lib/supabase/client";

interface UploadPayload {
  file: File;
  title: string;
  description: string;
  category: string;
}

export function useSupabaseUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const upload = useCallback(async (payload: UploadPayload) => {
    const { file, title, description, category } = payload;
    const supabase = createClientSupabase();

    // Get current user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      throw new Error("You must be logged in to upload images");
    }

    setUploading(true);
    setProgress(0);

    // Generate unique filename
    const fileExt = file.name.split(".").pop();
    const fileName = `${category}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    // Upload file to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("images")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    setProgress(50);

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from("images")
      .getPublicUrl(fileName);

    // Insert record to database
    const { error: dbError } = await supabase.from("images").insert({
      title,
      description,
      category,
      image_url: publicUrl,
      uploaded_by: session.user.id,
    });

    if (dbError) {
      // Clean up uploaded file if database insert fails
      await supabase.storage.from("images").remove([fileName]);
      throw dbError;
    }

    setProgress(100);
    setUploading(false);
  }, []);

  return { upload, uploading, progress };
}