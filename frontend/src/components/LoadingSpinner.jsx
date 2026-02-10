export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-4 py-8 animate-fade-in">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-forest-200 rounded-full" />
        <div className="absolute inset-0 border-4 border-transparent border-t-forest-600 rounded-full animate-spin" />
      </div>
      <p className="text-coffee-500 font-medium animate-pulse-slow">
        Analyzing your image...
      </p>
    </div>
  );
}
