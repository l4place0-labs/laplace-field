export function Mark() {
  return (
    <svg viewBox="0 0 42 38" width="42" height="38" aria-hidden="true" fill="currentColor">
      <path d="M.8 33 16.25 4h7.25L8.1 33zM12.1 33 25.55 7.8 41 33h-8.25l-7.06-12.1L19.43 33Z" />
    </svg>
  );
}

export function Spark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <path key={a} d="M12 0V24" transform={'rotate(' + a + ' 12 12)'} />
      ))}
    </svg>
  );
}
