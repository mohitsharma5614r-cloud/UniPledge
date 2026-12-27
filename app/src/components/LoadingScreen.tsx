export default function LoadingScreen() {
  return (
    <div className="up-loading" role="status" aria-label="Loading UniPledge">
      <svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
        <circle cx="60" cy="60" r="44" />
        <g><path d="M60 5 L51 27 L60 22 Z" fill="#1550f0" transform="rotate(90 60 16)" /><path d="M60 5 L60 22 L69 27 Z" fill="#0b3cc4" transform="rotate(90 60 16)" /></g>
      </svg>
      <p className="font-display text-lg">UniPledge</p>
    </div>
  );
}
