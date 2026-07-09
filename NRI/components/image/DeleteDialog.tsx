"use client";

import { Button } from "../ui/button";

interface DeleteDialogProps {
  open: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
  deleting?: boolean;
}

export function DeleteDialog({ open, title, onCancel, onConfirm, deleting = false }: DeleteDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-premium">
        <h3 className="text-xl font-semibold text-gray-900">Delete image?</h3>
        <p className="mt-3 text-sm leading-6 text-gray-600">
          Are you sure you want to remove <span className="font-semibold text-gray-900">{title}</span> from the gallery?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
}