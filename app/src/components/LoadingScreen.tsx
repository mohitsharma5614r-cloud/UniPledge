export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center" role="status" aria-label="Loading UniPledge" style={{ backgroundColor: 'var(--canvas)' }}>
      <div className="text-center">
        <div className="relative mx-auto mb-4 h-12 w-12">
          <div className="absolute inset-0 rounded-full border-4 opacity-25" style={{ borderColor: 'var(--primary-color)' }} />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-[var(--primary-color)] border-t-transparent" />
        </div>
        <p className="font-display text-lg" style={{ color: 'var(--text-primary)' }}>UniPledge</p>
      </div>
    </div>
  );
}
