function ConfidenceBadge({ confidence }) {
  const pct = Math.round(confidence * 100);
  let color = 'bg-red-100 text-red-700';
  if (pct >= 80) color = 'bg-forest-100 text-forest-800';
  else if (pct >= 50) color = 'bg-yellow-100 text-yellow-700';

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${color}`}>
      {pct}% match
    </span>
  );
}

function TypeTag({ type }) {
  const icons = {
    animal: '🐾',
    plant: '🌿',
    flower: '🌸',
    fungus: '🍄',
    insect: '🦋',
  };
  return (
    <span className="px-3 py-1 bg-coffee-100 text-coffee-600 rounded-full text-sm font-medium">
      {icons[type] || '🔬'} {type}
    </span>
  );
}

export default function ResultsCard({ result }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up">
      {result.wikipedia_image_url && (
        <div className="w-full h-48 bg-forest-100">
          <img
            src={result.wikipedia_image_url}
            alt={result.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-coffee-700">{result.name}</h2>
            {result.scientific_name && (
              <p className="text-coffee-400 italic">{result.scientific_name}</p>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <ConfidenceBadge confidence={result.confidence} />
            {result.type && <TypeTag type={result.type} />}
          </div>
        </div>

        {result.description && (
          <p className="text-coffee-600 leading-relaxed">{result.description}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.habitat && (
            <div className="bg-forest-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-forest-700 mb-1">Habitat</h3>
              <p className="text-coffee-600 text-sm">{result.habitat}</p>
            </div>
          )}
          {result.diet_or_plant_type && (
            <div className="bg-coffee-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-coffee-600 mb-1">
                {result.type === 'animal' || result.type === 'insect' ? 'Diet' : 'Plant Type'}
              </h3>
              <p className="text-coffee-600 text-sm">{result.diet_or_plant_type}</p>
            </div>
          )}
        </div>

        {result.fun_facts?.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-forest-700 mb-2">Fun Facts</h3>
            <ul className="space-y-2">
              {result.fun_facts.map((fact, i) => (
                <li key={i} className="flex gap-2 text-sm text-coffee-600">
                  <span className="text-forest-500 mt-0.5">✦</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.wikipedia_url && (
          <a
            href={result.wikipedia_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm text-forest-600 hover:text-forest-800 font-medium hover:underline"
          >
            Learn more on Wikipedia →
          </a>
        )}
      </div>
    </div>
  );
}
