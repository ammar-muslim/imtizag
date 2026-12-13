type Props = {
  size?: number;
  mono?: boolean;
  withWordmark?: boolean;
  className?: string;
};

/* اتجاه اللوجو: Fitted Module — أربع وحدات بتتجمّع، ووحدة نحاسية تكمّل الشكل. */
export function Logo({ size = 28, mono = false, withWordmark = true, className = "" }: Props) {
  const petrol = mono ? "currentColor" : "#0f4c55";
  const copper = mono ? "currentColor" : "#c4622d";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        role="img"
        aria-label="امتزاج"
        focusable="false"
      >
        <rect x="0" y="0" width="14" height="14" rx="2.5" fill={petrol} />
        <rect x="18" y="0" width="14" height="14" rx="2.5" fill={petrol} opacity="0.72" />
        <rect x="0" y="18" width="14" height="14" rx="2.5" fill={petrol} opacity="0.72" />
        <rect x="18" y="18" width="14" height="14" rx="2.5" fill={copper} />
      </svg>
      {withWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className="text-[1.08rem] font-bold"
            style={{ fontFamily: "var(--font-plex-arabic)" }}
          >
            امتزاج
          </span>
          <span
            className="mt-0.5 text-[0.62rem] font-medium tracking-[0.16em] text-muted"
            style={{ fontFamily: "var(--font-plex-latin)" }}
          >
            Imtizag
          </span>
        </span>
      ) : null}
    </span>
  );
}
