import { useState, useRef, useCallback } from 'react';

export const useTrafficSimulator = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const shouldStop = useRef(false);

  // --- DOWNLOAD TEST ---
  const startDownload = useCallback(async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    shouldStop.current = false;

    console.log("Start spam Download...");

    const downloadLoop = async () => {
      if (shouldStop.current) {
        setIsDownloading(false);
        return;
      }

      try {
        const url = `https://speed.cloudflare.com/__down?bytes=10000000&t=${Date.now()}`;
        const response = await fetch(url, { cache: 'no-store' });
        
        if (response.ok) {
           console.log("✅ Downloaded 1 file 10MB");
        } else {
           console.log("❌ Server error:", response.status);
        }
        
        downloadLoop();
      } catch (e) {
        console.error("❌ Network error:", e);
        setIsDownloading(false);
      }
    };

    downloadLoop();
  }, [isDownloading]);

  // --- UPLOAD TEST ---
  const startUpload = useCallback(async () => {
    if (isUploading) return;
    setIsUploading(true);
    shouldStop.current = false;

    console.log("Start spam Upload...");

    // Tạo một cục data rác khoảng 2MB
    const randomData = 'x'.repeat(2 * 1024 * 1024); 

    const uploadLoop = async () => {
      if (shouldStop.current) {
        setIsUploading(false);
        return;
      }

      try {
        // Post dữ liệu lên server test của Cloudflare
        await fetch('https://speed.cloudflare.com/__up', {
          method: 'POST',
          body: randomData,
          headers: {
            'Content-Type': 'text/plain',
          },
        });

        uploadLoop();
      } catch (e) {
        console.log("Upload error:", e);
        setIsUploading(false);
      }
    };

    uploadLoop();
  }, [isUploading]);

  // --- STOP ALL ---
  const stopAll = useCallback(() => {
    shouldStop.current = true;
    setIsDownloading(false);
    setIsUploading(false);
    console.log("🛑 Đã bấm Stop");
  }, []);

  return {
    isDownloading,
    isUploading,
    startDownload,
    startUpload,
    stopAll
  };
};