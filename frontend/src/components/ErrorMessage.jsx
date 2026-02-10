export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center animate-fade-in">
      <div className="text-3xl mb-2">⚠️</div>
      <p className="text-red-700 font-medium mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2 bg-coffee-500 text-white rounded-lg hover:bg-coffee-600 transition-colors font-medium text-sm"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
