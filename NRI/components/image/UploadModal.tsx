'use client';

import { useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IMAGE_CATEGORIES } from '@/lib/constants/imageCategories';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  uploading?: boolean;
  error?: string | null;
  onSubmit: (payload: {
    file: File;
    title: string;
    description: string;
    category: string;
  }) => Promise<void>;
}

export default function UploadModal({
  open,
  onClose,
  onSubmit,
  uploading = false,
  error = null,
}: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('gallery');
  const [localError, setLocalError] = useState<string | null>(null);

  if (!open) return null;

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selected = event.target.files?.[0];

    if (!selected) return;

    if (!selected.type.startsWith('image/')) {
      setLocalError('Please select a valid image.');
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setLocalError(null);
  };

  async function handleSubmit() {
    if (!file) {
      setLocalError('Please select an image.');
      return;
    }

    if (!title.trim()) {
      setLocalError('Please enter title.');
      return;
    }

    if (!description.trim()) {
      setLocalError('Please enter description.');
      return;
    }

    await onSubmit({
      file,
      title: title.trim(),
      description: description.trim(),
      category,
    });

    handleClose();
  }

  function handleClose() {
    setFile(null);
    setPreview('');
    setTitle('');
    setDescription('');
    setCategory('gallery');
    setLocalError(null);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">

          <div>

            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Admin Upload
            </p>

            <h2 className="text-2xl font-bold">
              Upload College Image
            </h2>

          </div>

          <button onClick={handleClose}>
            <X className="h-6 w-6" />
          </button>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Image */}

          <div>

            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed">

              <ImagePlus className="h-10 w-10" />

              <p className="mt-3 font-semibold">
                Choose Image
              </p>

              <p className="text-sm text-gray-500">
                JPG • PNG • WEBP
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />

            </label>

            {preview && (
              <img
                src={preview}
                className="mt-4 h-48 w-full rounded-2xl object-cover"
                alt="preview"
              />
            )}

          </div>

          {/* Form */}

          <div className="space-y-4">

            <input
              placeholder="Image Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border p-3"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border p-3"
            >
              {IMAGE_CATEGORIES.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </select>

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              className="w-full rounded-xl border p-3"
            />

            {(localError || error) && (
              <p className="text-sm text-red-600">
                {localError || error}
              </p>
            )}

            <div className="flex justify-end gap-3">

              <Button
                variant="ghost"
                onClick={handleClose}
              >
                Cancel
              </Button>

              <Button
                disabled={uploading}
                onClick={handleSubmit}
              >
                {uploading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}

                {uploading ? 'Uploading...' : 'Upload Image'}
              </Button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}