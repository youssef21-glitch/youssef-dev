import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiTrash2, FiImage, FiCopy, FiCheck } from 'react-icons/fi';
import { mediaDB } from '../../storage/indexeddb';
import { useToast } from '../../context/ToastContext';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import type { MediaItem } from '../../types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function MediaLibrary() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [urls, setUrls] = useState<Map<string, string>>(new Map());
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addToast } = useToast();

  const loadItems = async () => {
    const allItems = await mediaDB.getAll();
    setItems(allItems);
    const urlMap = new Map<string, string>();
    allItems.forEach((item) => {
      urlMap.set(item.id, URL.createObjectURL(item.blob));
    });
    setUrls(urlMap);
  };

  useEffect(() => {
    loadItems();
    return () => { urls.forEach((u) => URL.revokeObjectURL(u)); };
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      for (const file of files) {
        if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) {
          addToast('error', `${file.name}: Only PNG, JPG, JPEG, WEBP allowed`);
          continue;
        }
        if (file.size > 10 * 1024 * 1024) {
          addToast('error', `${file.name}: File too large (max 10MB)`);
          continue;
        }
        const item: MediaItem = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2),
          name: file.name,
          blob: file,
          type: file.type,
          size: file.size,
          createdAt: new Date().toISOString(),
        };
        await mediaDB.add(item);
      }
      addToast('success', `${files.length} image(s) uploaded`);
      await loadItems();
    } catch {
      addToast('error', 'Failed to upload');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await mediaDB.delete(deleteId);
    addToast('success', 'Image deleted');
    setDeleteId(null);
    await loadItems();
  };

  const copyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    addToast('info', 'Image ID copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Media Library</h2>
          <p className="text-sm text-gray-400 mt-1">{items.length} images stored locally</p>
        </div>
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/jpg,image/webp" multiple className="hidden" onChange={handleUpload} />
        <button
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2"
        >
          <FiUpload size={16} />
          {uploading ? 'Uploading...' : 'Upload Images'}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="bg-gray-800/50 border border-white/5 rounded-2xl p-12 text-center">
          <FiImage className="text-gray-600 mx-auto mb-4" size={48} />
          <p className="text-gray-500 mb-4">No images uploaded yet</p>
          <button
            onClick={() => inputRef.current?.click()}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all inline-flex items-center gap-2"
          >
            <FiUpload size={16} /> Upload Your First Image
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="group bg-gray-800/50 border border-white/5 rounded-xl overflow-hidden hover:border-primary-500/30 transition-all"
            >
              <div className="aspect-square overflow-hidden">
                {urls.get(item.id) ? (
                  <img src={urls.get(item.id)} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full bg-gray-800 animate-pulse" />
                )}
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-300 truncate" title={item.name}>{item.name}</p>
                <p className="text-xs text-gray-500">{formatSize(item.size)}</p>
                <div className="flex gap-1 mt-2">
                  <button
                    onClick={() => copyId(item.id)}
                    className="flex-1 p-1.5 text-gray-400 hover:text-blue-400 rounded-lg hover:bg-blue-500/10 transition-all text-center"
                    title="Copy ID"
                  >
                    {copiedId === item.id ? <FiCheck size={14} className="mx-auto text-green-400" /> : <FiCopy size={14} className="mx-auto" />}
                  </button>
                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="flex-1 p-1.5 text-gray-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all text-center"
                    title="Delete"
                  >
                    <FiTrash2 size={14} className="mx-auto" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Image"
        message="Are you sure you want to delete this image? This may affect projects or pages using it."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
