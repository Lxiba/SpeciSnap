import { useEffect } from 'react';

export default function CameraCapture({ stream, videoRef, onCapture, onClose }) {
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, videoRef]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col animate-fade-in">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 safe-top text-white text-3xl hover:text-coffee-300 active:scale-90 transition-all z-10 w-12 h-12 flex items-center justify-center"
        aria-label="Close camera"
      >
        ✕
      </button>

      {/* Video feed — fills the screen */}
      <div className="flex-1 relative overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Capture controls */}
      <div className="bg-black/80 safe-bottom flex flex-col items-center py-6 gap-2">
        <button
          onClick={onCapture}
          className="w-20 h-20 rounded-full bg-white border-4 border-forest-500 active:scale-90 transition-all shadow-lg flex items-center justify-center"
          aria-label="Capture photo"
        >
          <div className="w-16 h-16 rounded-full bg-forest-600 active:bg-forest-500 transition-colors" />
        </button>
        <p className="text-white/60 text-xs">Tap to capture</p>
      </div>
    </div>
  );
}
