import { useRef, useState } from 'react';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const MOCK_CDN = (name) =>
  `https://cdn.signal.example/uploads/${Date.now()}-${encodeURIComponent(name)}`;

/**
 * Optimistic image upload.
 * Returns an immediate local blob URL, then asynchronously
 * resolves to the "CDN" URL. Ignores non-image files.
 */
export function useImageUpload() {
  const [uploading, setUploading] = useState(false);
  const busy = useRef(false);

  const upload = async (file) => {
    if (!file || !file.type?.startsWith('image/')) return null;
    const localUrl = URL.createObjectURL(file);
    busy.current = true;
    setUploading(true);
    try {
      await delay(1200); // simulate network
      return { localUrl, url: MOCK_CDN(file.name) };
    } finally {
      busy.current = false;
      setUploading(false);
    }
  };

  return { upload, uploading };
}

export default useImageUpload;