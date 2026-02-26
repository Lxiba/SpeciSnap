import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import CameraCapture from './components/CameraCapture';
import ImagePreview from './components/ImagePreview';
import LoadingSpinner from './components/LoadingSpinner';
import ResultsCard from './components/ResultsCard';
import SimilarSpecies from './components/SimilarSpecies';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';
import { useImageUpload } from './hooks/useImageUpload';
import { useCamera } from './hooks/useCamera';
import { useIdentify } from './hooks/useIdentify';
import { useInstallPrompt } from './hooks/useInstallPrompt';

function App() {
  const { imageData, error: uploadError, processFile, clearImage } = useImageUpload();
  const { isOpen: cameraOpen, stream, cameraError, videoRef, openCamera, closeCamera, capturePhoto } = useCamera();
  const { loading, result, error: identifyError, identify, reset } = useIdentify();
  const { install } = useInstallPrompt();

  const handleFileSelected = async (file) => {
    reset();
    await processFile(file);
  };

  const handleCameraCapture = async () => {
    const file = await capturePhoto();
    if (file) {
      reset();
      await processFile(file);
    }
  };

  const handleIdentify = () => {
    if (imageData) {
      identify(imageData.base64, imageData.mimeType);
    }
  };

  const handleReset = () => {
    clearImage();
    reset();
  };

  const showUpload = !imageData && !loading && !result;
  const showPreview = imageData && !loading && !result;
  const showResults = result && !loading;

  return (
    <div className="min-h-screen flex flex-col select-none">
      <Header onInstall={install} />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8">
        {/* Hero */}
        {showUpload && (
          <div className="text-center mb-6 sm:mb-8 animate-fade-in">
            <h2 className="text-2xl sm:text-4xl font-bold text-coffee-700 mb-2 sm:mb-3">
              Identify Any Species
            </h2>
            <p className="text-coffee-400 text-base sm:text-lg max-w-lg mx-auto">
              Snap or upload a photo of any animal, plant, or flower and get instant AI-powered identification.
            </p>
          </div>
        )}

        <div className="space-y-4 sm:space-y-6">
          {/* Upload zone */}
          {showUpload && (
            <>
              {/* Camera button first on mobile — primary action */}
              <button
                onClick={openCamera}
                className="w-full py-4 bg-forest-700 text-white rounded-2xl hover:bg-forest-600 active:scale-[0.98] transition-all font-semibold text-lg shadow-md sm:order-last"
              >
                📸 Open Camera
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-coffee-200" />
                <span className="text-coffee-300 text-sm">or upload a photo</span>
                <div className="flex-1 h-px bg-coffee-200" />
              </div>

              <ImageUpload onFileSelected={handleFileSelected} disabled={loading} />
            </>
          )}

          {/* Upload / camera errors */}
          {(uploadError || cameraError) && (
            <ErrorMessage message={uploadError || cameraError} />
          )}

          {/* Image preview + identify button */}
          {showPreview && (
            <div className="space-y-4">
              <ImagePreview src={imageData.previewUrl} onClear={handleReset} disabled={loading} />
              <button
                onClick={handleIdentify}
                className="w-full py-4 bg-forest-700 text-white rounded-2xl hover:bg-forest-600 active:scale-[0.98] active:bg-forest-800 transition-all font-semibold text-lg shadow-md"
              >
                🔍 Identify Species
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <>
              {imageData && (
                <ImagePreview src={imageData.previewUrl} onClear={() => {}} disabled />
              )}
              <LoadingSpinner />
            </>
          )}

          {/* Identification error */}
          {identifyError && !loading && (
            <ErrorMessage message={identifyError} onRetry={handleReset} />
          )}

          {/* Results */}
          {showResults && (
            <div className="space-y-4 sm:space-y-6">
              <ResultsCard result={result} />

              {result.similar_species?.length > 0 && (
                <SimilarSpecies species={result.similar_species} />
              )}

              <button
                onClick={handleReset}
                className="w-full py-4 bg-coffee-500 text-white rounded-2xl hover:bg-coffee-600 active:scale-[0.98] transition-all font-semibold text-lg shadow-md"
              >
                🔄 Identify Another
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Camera modal */}
      {cameraOpen && stream && (
        <CameraCapture
          stream={stream}
          videoRef={videoRef}
          onCapture={handleCameraCapture}
          onClose={closeCamera}
        />
      )}

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
