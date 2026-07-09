import { ImageCard } from './ImageCard';
import type { GalleryImage } from '@/lib/images';

interface ImageGridProps {
  images: GalleryImage[];
  role: 'admin' | 'student';
  onEdit?: (image: GalleryImage) => void;
  onDelete?: (image: GalleryImage) => void;
}

export function ImageGrid({ images, role, onEdit, onDelete }: ImageGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} role={role} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
