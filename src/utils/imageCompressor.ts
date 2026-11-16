/**
 * In-browser image compressor targeting ~100KB to 200KB per image
 * Keeps the client within Supabase free storage tier without quality degradation.
 */

export interface CompressionResult {
  file: File;
  previewUrl: string;
  originalSizeKB: number;
  compressedSizeKB: number;
  width: number;
  height: number;
}

export async function compressImage(
  file: File,
  targetMinKB: number = 100,
  targetMaxKB: number = 200
): Promise<CompressionResult> {
  const originalSizeKB = Math.round(file.size / 1024);

  // If already under targetMaxKB and is standard jpeg/webp, we can still optimize dimensions
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image for compression'));
      img.onload = async () => {
        try {
          const maxDimension = 1600;
          let width = img.width;
          let height = img.height;

          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Canvas 2D context unavailable');
          }

          // Fill white background for transparent PNGs converted to JPEG
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          // Binary search / iterative quality adjustment to hit 100KB-200KB
          let quality = 0.82;
          let minQ = 0.3;
          let maxQ = 0.95;
          let bestBlob: Blob | null = null;

          for (let step = 0; step < 5; step++) {
            const blob = await new Promise<Blob | null>((res) =>
              canvas.toBlob((b) => res(b), 'image/jpeg', quality)
            );
            if (!blob) break;

            const sizeKB = blob.size / 1024;
            bestBlob = blob;

            if (sizeKB > targetMaxKB) {
              maxQ = quality;
              quality = (minQ + quality) / 2;
            } else if (sizeKB < targetMinKB && quality < 0.9) {
              minQ = quality;
              quality = (maxQ + quality) / 2;
            } else {
              break;
            }
          }

          if (!bestBlob) {
            throw new Error('Could not compress image');
          }

          const compressedSizeKB = Math.round(bestBlob.size / 1024);
          const safeName = file.name.replace(/\.[^/.]+$/, '') + '.jpg';
          const compressedFile = new File([bestBlob], safeName, {
            type: 'image/jpeg',
            lastModified: Date.now(),
          });

          const previewUrl = URL.createObjectURL(bestBlob);

          resolve({
            file: compressedFile,
            previewUrl,
            originalSizeKB,
            compressedSizeKB,
            width,
            height,
          });
        } catch (err) {
          reject(err);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}
