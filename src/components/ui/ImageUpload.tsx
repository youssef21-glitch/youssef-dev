import { useRef, useState } from 'react';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import { useImageUrl } from '../../hooks/useImageUrl';
import { useImageUpload } from '../../hooks/useImageUpload';
import { motion } from 'framer-motion';

interface ImageUploadProps {
  currentId: string;
  onUpload: (id: string) => void;
  onRemove: () => void;
  label?: string;
  className?: string;
  accept?: string;
}

export function ImageUpload({ currentId, onUpload, onRemove, label = 'Upload Image', className = '' }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const url = useImageUrl(currentId);
  const { uploadImage, uploading } = useImageUpload();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const item = await uploadImage(file);
    if (item) onUpload(item.id);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={className}>
      {label && <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      {url ? (
        <div className="relative group">
          <img src={url} alt="Uploaded" className="w-full h-40 object-cover rounded-xl border border-gray-700" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-3">
            <button
              onClick={() => inputRef.current?.click()}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-500"
            >
              Change
            </button>
            <button
              onClick={onRemove}
              className="px-3 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-500"
            >
              <FiX size={16} />
            </button>
          </div>
        </div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-40 border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-primary-500 hover:text-primary-400 transition-colors"
        >
          {uploading ? (
            <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <FiImage size={32} />
              <span className="text-sm">{label}</span>
              <span className="text-xs text-gray-500">PNG, JPG, JPEG, WEBP</span>
            </>
          )}
        </motion.button>
      )}
    </div>
  );
}

interface MultiImageUploadProps {
  ids: string[];
  onUpload: (id: string) => void;
  onRemove: (id: string) => void;
  label?: string;
}

export function MultiImageUpload({ ids, onUpload, onRemove, label = 'Gallery Images' }: MultiImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { uploadMultiple, uploading } = useImageUpload();
  const [imageUrls, setImageUrls] = useState<Map<string, string>>(new Map());

  const loadUrls = async (newIds: string[]) => {
    const map = new Map(imageUrls);
    for (const id of newIds) {
      if (!map.has(id)) {
        try {
          const { mediaDB } = await import('../../storage/indexeddb');
          const blobUrl = await mediaDB.getBlobUrl(id);
          if (blobUrl) map.set(id, blobUrl);
        } catch {}
      }
    }
    setImageUrls(map);
  };

  useState(() => { loadUrls(ids); });

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const items = await uploadMultiple(files);
    items.forEach((item) => onUpload(item.id));
    loadUrls(items.map((i) => i.id));
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <div className="grid grid-cols-3 gap-3 mb-3">
        {ids.map((id) => {
          const u = imageUrls.get(id);
          return (
            <div key={id} className="relative group">
              {u ? (
                <img src={u} alt="" className="w-full h-24 object-cover rounded-lg border border-gray-700" />
              ) : (
                <div className="w-full h-24 bg-gray-800 rounded-lg border border-gray-700 animate-pulse" />
              )}
              <button
                onClick={() => onRemove(id)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiX size={12} className="text-white" />
              </button>
            </div>
          );
        })}
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="w-full py-3 border-2 border-dashed border-gray-600 rounded-xl flex items-center justify-center gap-2 text-gray-400 hover:border-primary-500 hover:text-primary-400 transition-colors text-sm"
      >
        <FiUpload size={16} />
        {uploading ? 'Uploading...' : 'Add Images'}
      </button>
    </div>
  );
}
