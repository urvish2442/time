export const TimerBackdrop = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div className="absolute inset-0 bg-[var(--background)]" />
    <div className="absolute inset-0 bg-[image:var(--page-gradient)]" />
  </div>
);
