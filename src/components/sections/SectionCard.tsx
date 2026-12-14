import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Optional guest identity for a card. Games like ArcZero announce themselves in
 * their own palette rather than the site's phosphor tokens (see CLAUDE.md), so
 * the card keeps one shared *structure* while letting colours/type be overridden.
 */
export interface CardTheme {
  accent: string;
  border: string;
  background: string;
  fontFamily?: string;
  /** Body copy colour; defaults to a muted version of the accent-neutral text. */
  body?: string;
  /** Dim colour for eyebrow/meta/facets. */
  dim?: string;
  hoverBackground?: string;
  /** Title letter-spacing. Short wordmarks take more; long titles need less. */
  titleTracking?: string;
  /** Extra background-image layers drawn over the background (a faint texture). */
  pattern?: string;
  /** Hover glow colour for playable cards; defaults to the accent. */
  glow?: string;
}

interface SectionCardProps {
  /** Top-left label, e.g. "SERIES 001" or "DEPLOYED". */
  eyebrow?: string;
  /** Top-right label, e.g. "complete · 8 parts". */
  meta?: string;
  title: string;
  /** Uppercase tracked line under the title. */
  tagline?: string;
  description: ReactNode;
  /** Dim single line of facets, e.g. "10 levels · daily challenge". */
  facets?: string;
  cta: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  theme?: CardTheme;
  ariaLabel?: string;
  /** Game-card feel: tilts toward the pointer, lifts and glows on hover, presses on click. */
  playable?: boolean;
  /** Title font-size; defaults to clamp(1.5rem, 7vw, 2.5rem). Grid cards need smaller. */
  titleSize?: string;
  /** Stretch to the grid cell's height, with the CTA pinned to the bottom. */
  fill?: boolean;
  /** A small extra control in the bottom-right corner, level with the CTA. It sits on top of the
   *  card rather than inside it, because the card is itself a link and a link can't hold another. */
  corner?: ReactNode;
}

export function SectionCard({
  eyebrow,
  meta,
  title,
  tagline,
  description,
  facets,
  cta,
  href,
  onClick,
  theme,
  ariaLabel,
  playable,
  titleSize,
  fill,
  corner,
}: SectionCardProps) {
  const themed = !!theme;
  const { prefersReducedMotion } = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const motion = !!playable && !prefersReducedMotion;

  // The tilt follows the pointer through CSS variables, so moving the mouse
  // never re-renders the card.
  const setVars = (vars: Record<string, string>) => {
    const el = cardRef.current;
    if (el) for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
  };
  // If reduced motion is switched on mid-hover, the handlers go away; put the card back flat.
  useEffect(() => {
    if (!motion) setVars({ "--rx": "0deg", "--ry": "0deg", "--lift": "0px", "--press": "1" });
  }, [motion]);
  const playableHandlers = motion
    ? {
        onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
          const r = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          setVars({ "--rx": `${(-y * 8).toFixed(2)}deg`, "--ry": `${(x * 10).toFixed(2)}deg`, "--lift": "-6px" });
        },
        onMouseLeave: () => setVars({ "--rx": "0deg", "--ry": "0deg", "--lift": "0px", "--press": "1" }),
        onMouseDown: () => setVars({ "--press": "0.96" }),
        onMouseUp: () => setVars({ "--press": "1" }),
      }
    : {};

  const shell: CSSProperties = themed
    ? {
        background: theme!.pattern ? `${theme!.pattern}, ${theme!.background}` : theme!.background,
        border: `1px solid ${theme!.border}`,
        borderRadius: 4,
        fontFamily: theme!.fontFamily,
      }
    : {};
  if (playable) {
    (shell as Record<string, string>)["--glow"] = theme?.glow ?? theme?.accent ?? "hsl(var(--accent))";
  }

  const dim = themed ? { color: theme!.dim ?? "rgba(255,255,255,0.5)" } : undefined;
  const bodyCol = themed ? { color: theme!.body ?? "rgba(255,255,255,0.7)" } : undefined;

  const inner = (
    <>
      {motion && (
        // a band of light that sweeps across the card on hover, like a foil trading card
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
          style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.10) 50%, transparent 65%)" }}
        />
      )}
      {(eyebrow || meta) && (
        <div className="flex items-baseline justify-between gap-x-3 gap-y-1 flex-wrap mb-2">
          {eyebrow && (
            <span
              className={`text-[10px] sm:text-[11px] tracking-[0.12em] ${themed ? "" : "text-phosphor-dim"}`}
              style={dim}
            >
              {eyebrow}
            </span>
          )}
          {meta && (
            <span
              className={`text-[10px] sm:text-[11px] ${themed ? "" : "text-phosphor-dim"}`}
              style={dim}
            >
              {meta}
            </span>
          )}
        </div>
      )}

      <h3
        className={`leading-tight break-words mb-1 font-normal ${themed ? "" : "text-phosphor"}`}
        style={{
          fontSize: titleSize ?? "clamp(1.5rem, 7vw, 2.5rem)",
          letterSpacing: theme?.titleTracking ?? "0.02em",
          ...(themed ? { color: theme!.accent } : {}),
        }}
      >
        {title}
      </h3>

      {tagline && (
        <p
          className={`uppercase leading-snug mb-4 text-[10px] sm:text-xs ${themed ? "" : "text-phosphor-dim"}`}
          style={{ letterSpacing: "0.2em", ...(dim ?? {}) }}
        >
          {tagline}
        </p>
      )}

      <p
        className={`text-xs sm:text-sm leading-relaxed mb-4 ${themed ? "" : "text-foreground/70"}`}
        style={bodyCol}
      >
        {description}
      </p>

      {facets && (
        <p
          className={`text-[10px] sm:text-[11px] leading-relaxed mb-5 ${themed ? "" : "text-phosphor-dim"}`}
          style={{ letterSpacing: "0.06em", ...(dim ?? {}) }}
        >
          {facets}
        </p>
      )}

      <span
        className={`${fill ? "mt-auto self-start " : ""}inline-flex items-center justify-center min-h-[38px] px-5 py-2 text-xs sm:text-[13px] border rounded-[2px] transition-colors duration-150 ${
          themed ? "" : "border-border/70 text-phosphor group-hover:border-phosphor group-hover:bg-phosphor/10"
        }`}
        style={
          themed
            ? { color: theme!.accent, borderColor: theme!.accent, letterSpacing: "0.15em" }
            : { letterSpacing: "0.1em" }
        }
      >
        {cta}
      </span>
    </>
  );

  const shellClass =
    `group block w-full text-left font-mono p-5 sm:p-7 no-underline cursor-pointer ` +
    (fill ? "h-full flex flex-col " : "mb-6 ") +
    (motion
      ? "relative overflow-hidden will-change-transform [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))_translateY(var(--lift,0px))_scale(var(--press,1))] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_14px_40px_-10px_var(--glow)] focus-visible:shadow-[0_14px_40px_-10px_var(--glow)] "
      : playable
        ? "relative overflow-hidden "
        : "") +
    (themed
      ? "hover:brightness-110 focus-visible:outline-none focus-visible:ring-1"
      : "border border-border/60 hover:border-phosphor/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-phosphor/60 bg-transparent transition-colors");

  const card = href ? (
      <a
        ref={(el) => (cardRef.current = el)}
        href={href}
        onClick={onClick}
        className={shellClass}
        style={shell}
        aria-label={ariaLabel}
        {...playableHandlers}
      >
        {inner}
      </a>
  ) : (
    <button
      ref={(el) => (cardRef.current = el)}
      type="button"
      onClick={onClick}
      className={shellClass}
      style={shell}
      aria-label={ariaLabel}
      {...playableHandlers}
    >
      {inner}
    </button>
  );

  if (!corner) return card;
  return (
    <div className={`relative ${fill ? "h-full" : ""}`}>
      {card}
      <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7">{corner}</div>
    </div>
  );
}

export default SectionCard;
