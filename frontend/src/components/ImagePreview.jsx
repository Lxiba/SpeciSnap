export default function ImagePreview({ src, onClear, disabled }) {
  return (
    <div className="relative animate-bounce-in">
      <img
        src={src}
        alt="Uploaded preview"
        className="w-full max-h-80 object-contain rounded-2xl shadow-md bg-white"
      />
      {!disabled && (
        <button
          onClick={onClear}
          className="absolute top-2 right-2 w-8 h-8 bg-coffee-600 text-white rounded-full flex items-center justify-center hover:bg-coffee-500 transition-colors shadow-md text-sm"
          aria-label="Remove image"
        >
          ✕
        </button>
      )}
    </div>
  );
}
