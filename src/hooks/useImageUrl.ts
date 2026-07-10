import { useState, useEffect, useCallback } from 'react';
import { mediaDB } from '../storage/indexeddb';

export function useImageUrl(id: string | undefined) {
  const [url, setUrl] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!id) { setUrl(null); return; }
    try {
      const blobUrl = await mediaDB.getBlobUrl(id);
      setUrl(blobUrl);
    } catch {
      setUrl(null);
    }
  }, [id]);

  useEffect(() => {
    refresh();
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [id, refresh]);

  return url;
}

export function useMultipleImageUrls(ids: string[]) {
  const [urls, setUrls] = useState<Map<string, string>>(new Map());

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const map = await mediaDB.getMultiple(ids);
      if (cancelled) return;
      const urlMap = new Map<string, string>();
      map.forEach((item, key) => {
        urlMap.set(key, URL.createObjectURL(item.blob));
      });
      setUrls(urlMap);
    };
    if (ids.length > 0) load();
    return () => {
      cancelled = true;
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [ids.join(',')]);

  return urls;
}
