import { useState, useRef, useCallback } from 'react';

export default function ImageUpload({ onFileSelected, disabled }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (file && !disabled) {
        onFileSelected(file);
      }
    },
    [onFileSelected, disabled]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
    e.target.value = '';
  };

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer
        transition-all duration-200
        ${isDragging
          ? 'border-forest-600 bg-forest-100 scale-[1.02]'
          : 'border-coffee-300 bg-white hover:border-forest-500 hover:bg-forest-50'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleChange}
        className="hidden"
      />
      <div className="text-5xl mb-3">📷</div>
      <p className="text-coffee-600 font-medium text-lg">
        {isDragging ? 'Drop your image here' : 'Drag & drop an image here'}
      </p>
      <p className="text-coffee-400 text-sm mt-1">or click to browse</p>
      <p className="text-coffee-300 text-xs mt-3">
        Supports JPEG, PNG, WebP, GIF — max 10MB
      </p>
    </div>
  );
}
