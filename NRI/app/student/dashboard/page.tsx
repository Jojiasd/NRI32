'use client';

import { useEffect, useMemo, useState } from 'react';
import { Navbar } from '../../../components/layout/navbar';
import { Sidebar } from '../../../components/layout/sidebar';
import { ImageGrid } from '../../../components/image/ImageGrid';
import { LoadingSkeleton } from '../../../components/image/LoadingSkeleton';
import { SearchBar } from '../../../components/image/SearchBar';
import type { GalleryImage } from '@/lib/images';

export default function StudentDashboardPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/images', { credentials: 'include' });
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.message ?? 'Failed to load images');
        }

        setImages(payload.images ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load images');
      } finally {
        setLoading(false);
      }
    };

    void fetchImages();
  }, []);

  const filteredImages = useMemo(() => {
    const query = search.toLowerCase();

    return images.filter((image) => {
      return [image.title, image.description].some((value) => value.toLowerCase().includes(query));
    });
  }, [images, search]);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-[1600px] flex-col gap-6 lg:flex-row">
        <Sidebar />
        <div className="flex-1 space-y-6">
          <Navbar role="student" />
          <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-32px_rgba(15,23,42,0.35)] sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">Student gallery</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-900">Browse the latest images</h2>
                <p className="mt-3 max-w-2xl text-slate-600">Explore the gallery and view uploaded content without editing or removing anything.</p>
              </div>
            </div>

            <div className="mt-6 max-w-lg">
              <SearchBar value={search} onChange={setSearch} placeholder="Search images" />
            </div>

            {error ? <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div> : null}

            {loading ? (
              <div className="mt-8">
                <LoadingSkeleton />
              </div>
            ) : filteredImages.length === 0 ? (
              <div className="mt-10 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-600">
                <h3 className="text-xl font-semibold text-slate-900">No images available</h3>
                <p className="mt-2">The gallery will appear here once images are uploaded.</p>
              </div>
            ) : (
              <div className="mt-8">
                <ImageGrid images={filteredImages} role="student" />
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
