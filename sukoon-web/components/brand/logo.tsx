import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  /** Accent (sun/swirl) colour — defaults to saffron */
  accent?: string;
  /** Primary outline colour — defaults to teal */
  primary?: string;
  title?: string;
}

/**
 * Sukoon brand mark.
 * A stylised letter that evokes a sheltering arch with a warm sun
 * — the parent at home, the family watching over them.
 */
export function LogoMark({
  className,
  accent = "#D58F1E",
  primary = "#0E5C4E",
  title = "Sukoon",
}: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      role="img"
      aria-label={title}
      className={cn("block", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {/* Outer sheltering arch */}
      <path
        d="M22 132 V70 a38 38 0 0 1 76 0 V132"
        fill="none"
        stroke={primary}
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Inner protective curve */}
      <path
        d="M40 90 a20 20 0 1 0 28 18"
        fill="none"
        stroke={primary}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Warm sun / heart at centre */}
      <circle cx="58" cy="78" r="9" fill={accent} />
      {/* Saffron swoosh — the embrace */}
      <path
        d="M44 110 q14 -4 26 4 q12 6 22 -2"
        fill="none"
        stroke={accent}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  variant?: "default" | "light";
}

export function Logo({ className, showWordmark = true, variant = "default" }: LogoProps) {
  const isLight = variant === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark
        className="h-9 w-auto"
        primary={isLight ? "#FAF6EE" : "#0E5C4E"}
        accent="#D58F1E"
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-xl tracking-tight",
              isLight ? "text-cream-50" : "text-teal-700"
            )}
          >
            Sukoon
          </span>
          <span
            className={cn(
              "mt-0.5 text-[10px] uppercase tracking-[0.22em]",
              isLight ? "text-cream-200/80" : "text-saffron-500"
            )}
          >
            Care, close to home
          </span>
        </span>
      )}
    </span>
  );
}
