export default function BobIcon({ className }) {
  return (
    <svg className={className} width="28" height="20" viewBox="0 0 28 20" focusable="false" aria-hidden="true">
      <rect x="7" y="1" width="14" height="18" rx="2" fill="var(--navy)" />
      <rect x="3" y="3" width="4" height="4" fill="var(--ivory)" />
      <rect x="3" y="13" width="4" height="4" fill="var(--ivory)" />
      <rect x="21" y="3" width="4" height="4" fill="var(--ivory)" />
      <rect x="21" y="13" width="4" height="4" fill="var(--ivory)" />
      <rect x="10" y="4" width="8" height="6" rx="1" fill="var(--ivory)" />
      <circle cx="12" cy="15" r="1" fill="var(--ivory)" />
      <circle cx="16" cy="15" r="1" fill="var(--ivory)" />
    </svg>
  );
}
