"use client";

import { useState, useEffect, useRef } from "react";

export function useImagePreloader(
  folderPath: string,
  frameCount: number,
  prefix: string = "ezgif-frame-",
  extension: string = ".jpg"
) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const isCancelledRef = useRef(false);

  useEffect(() => {
    isCancelledRef.current = false;

    // Pre-allocate array with nulls to guarantee index ordering
    const orderedImages: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    let loaded = 0;

    const promises = Array.from({ length: frameCount }, (_, i) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        const indexStr = (i + 1).toString().padStart(3, "0");
        img.src = `${folderPath}/${prefix}${indexStr}${extension}`;
        img.onload = () => {
          if (!isCancelledRef.current) {
            orderedImages[i] = img;
            loaded++;
            setLoadedCount(loaded);
          }
          resolve();
        };
        img.onerror = () => resolve(); // skip failed frames
      });
    });

    Promise.all(promises).then(() => {
      if (!isCancelledRef.current) {
        // Filter out any failed frames but keep order
        setImages(orderedImages.filter((img): img is HTMLImageElement => img !== null));
      }
    });

    return () => {
      isCancelledRef.current = true;
    };
  }, [folderPath, frameCount, prefix, extension]);

  return {
    images,
    loadedCount,
    progress: Math.round((loadedCount / frameCount) * 100),
  };
}
