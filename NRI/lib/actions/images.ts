import { createServerSupabase } from "@/lib/supabase/server";
import type { ImageRecord } from "@/types/image";

// ============================================================
// Reusable image fetcher
// ============================================================
async function fetchImagesByCategory(
  category: string
): Promise<ImageRecord[]> {
  const supabase = await createServerSupabase();

  const { data, error } = await supabase
    .from("images")
    .select("*")
    .eq("category", category)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(`Error fetching ${category} images:`, error);
    return [];
  }

  return data || [];
}

// ============================================================
// Category-specific fetchers
// ============================================================
export async function fetchLogo(): Promise<ImageRecord | null> {
  const images = await fetchImagesByCategory("logo");
  return images.length > 0 ? images[0] : null;
}

export async function fetchBanner(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("banner");
}

export async function fetchDepartments(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("departments");
}

export async function fetchFaculty(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("faculty");
}

export async function fetchStudents(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("students");
}

export async function fetchCampus(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("campus");
}

export async function fetchEvents(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("latest-events");
}

export async function fetchPlacements(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("placements");
}

export async function fetchGallery(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("gallery");
}

export async function fetchNotices(): Promise<ImageRecord[]> {
  return fetchImagesByCategory("notices");
}