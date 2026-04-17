type Props = { size?: number };

export function Logo({ size = 28 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle
        cx="16"
        cy="16"
        r="14"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <path d="M8 16 L16 8 L24 16 L16 24 Z" fill="var(--accent)" />
    </svg>
  );
}
