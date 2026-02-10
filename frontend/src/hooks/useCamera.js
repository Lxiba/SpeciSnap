import { useState, useRef, useCallback } from 'react';

export function useCamera() {
  const [isOpen, setIsOpen] = useState(false);
  const [stream, setStream] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const videoRef = useRef(null);

  const openCamera = useCallback(async () => {
    setCameraError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1920 } },
      });
      setStream(mediaStream);
      setIsOpen(true);
    } catch {
      setCameraError('Unable to access camera. Please check permissions.');
    }
  }, []);

  const closeCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsOpen(false);
    setCameraError(null);
  }, [stream]);

  const capturePhoto = useCallback(() => {
    const video = videoRef.current;
    if (!video) return null;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);

    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
          closeCamera();
          resolve(file);
        },
        'image/jpeg',
        0.9
      );
    });
  }, [closeCamera]);

  return { isOpen, stream, cameraError, videoRef, openCamera, closeCamera, capturePhoto };
}
