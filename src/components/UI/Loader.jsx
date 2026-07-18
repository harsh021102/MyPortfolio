const Loader = ({ label = 'Loading…' }) => (
  <div className="flex h-[50vh] w-full items-center justify-center" role="status" aria-live="polite">
    <div className="flex flex-col items-center gap-3">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
      <span className="text-sm text-text-secondary">{label}</span>
    </div>
  </div>
);

export default Loader;
