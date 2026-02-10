export default function Header({ onInstall }) {
  return (
    <header className="bg-forest-800 text-white shadow-lg sticky top-0 z-40 safe-top">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
        <img src="/Favicon-Snap.png" alt="SpeciSnap logo" className="w-10 h-10 rounded-full shrink-0 object-cover" />
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold tracking-tight">SpeciSnap</h1>
        </div>
        <button
          onClick={onInstall}
          className="shrink-0 px-3 py-1.5 bg-forest-600 hover:bg-forest-500 active:scale-95 transition-all text-sm font-semibold rounded-lg shadow"
        >
          Install App
        </button>
      </div>
    </header>
  );
}
