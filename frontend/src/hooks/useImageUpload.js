import { useState, useCallback } from 'react';
import { validateImageFile, fileToBase64, resizeImage } from '../utils/imageUtils';

export function useImageUpload() {
  const [imageData, setImageData] = useState(null); // { base64, mimeType, previewUrl }
  const [error, setError] = useState(null);

  const processFile = useCallback(async (file) => {
    setError(null);

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return false;
    }

    try {
      const resized = await resizeImage(file);
      const base64 = await fileToBase64(resized);
      const previewUrl = URL.createObjectURL(resized);

      setImageData({
        base64,
        mimeType: resized.type,
        previewUrl,
      });
      return true;
    } catch {
      setError('Failed to process image. Please try another.');
      return false;
    }
  }, []);

  const clearImage = useCallback(() => {
    if (imageData?.previewUrl) {
      URL.revokeObjectURL(imageData.previewUrl);
    }
    setImageData(null);
    setError(null);
  }, [imageData]);

  return { imageData, error, processFile, clearImage };
}
