export default function SimilarSpecies({ species }) {
  if (!species || species.length === 0) return null;

  return (
    <div className="animate-slide-up">
      <h3 className="text-lg font-semibold text-coffee-600 mb-3">Could also be...</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {species.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-4 shadow-sm border border-coffee-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-semibold text-coffee-700 text-sm">{s.name}</h4>
              <span className="text-xs px-2 py-0.5 bg-coffee-100 text-coffee-500 rounded-full whitespace-nowrap">
                {Math.round(s.confidence * 100)}%
              </span>
            </div>
            {s.scientific_name && (
              <p className="text-xs text-coffee-400 italic mb-1">{s.scientific_name}</p>
            )}
            {s.description && (
              <p className="text-xs text-coffee-500">{s.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
