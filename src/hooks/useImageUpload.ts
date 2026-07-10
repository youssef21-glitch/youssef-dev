import { useState, useCallback } from 'react';
import { mediaDB } from '../storage/indexeddb';
import type { MediaItem } from '../types';
import { useToast } from '../context/ToastContext';

export function useImageUpload() {
  const [uploading, setUploading] = useState(false);
  const { addToast } = useToast();

  const uploadImage = useCallback(async (file: File): Promise<MediaItem | null> => {
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) {
      addToast('error', 'Only PNG, JPG, JPEG, and WEBP files are allowed');
      return null;
    }
    if (file.size > 10 * 1024 * 1024) {
      addToast('error', 'File size must be less than 10MB');
      return null;
    }
    setUploading(true);
    try {
      const item: MediaItem = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2),
        name: file.name,
        blob: file,
        type: file.type,
        size: file.size,
        createdAt: new Date().toISOString(),
      };
      await mediaDB.add(item);
      addToast('success', 'Image uploaded successfully');
      return item;
    } catch (err) {
      addToast('error', 'Failed to upload image');
      return null;
    } finally {
      setUploading(false);
    }
  }, [addToast]);

  const deleteImage = useCallback(async (id: string): Promise<boolean> => {
    try {
      await mediaDB.delete(id);
      addToast('success', 'Image deleted');
      return true;
    } catch {
      addToast('error', 'Failed to delete image');
      return false;
    }
  }, [addToast]);

  const getImageUrl = useCallback(async (id: string): Promise<string | null> => {
    if (!id) return null;
    try {
      return await mediaDB.getBlobUrl(id);
    } catch {
      return null;
    }
  }, []);

  const uploadMultiple = useCallback(async (files: File[]): Promise<MediaItem[]> => {
    setUploading(true);
    const results: MediaItem[] = [];
    try {
      for (const file of files) {
        if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) continue;
        const item: MediaItem = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2),
          name: file.name,
          blob: file,
          type: file.type,
          size: file.size,
          createdAt: new Date().toISOString(),
        };
        await mediaDB.add(item);
        results.push(item);
      }
      addToast('success', `${results.length} image(s) uploaded`);
    } catch {
      addToast('error', 'Failed to upload images');
    } finally {
      setUploading(false);
    }
    return results;
  }, [addToast]);

  return { uploadImage, deleteImage, getImageUrl, uploadMultiple, uploading };
}
