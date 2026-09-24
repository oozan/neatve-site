type MascotProps = {
  size?: number;
  className?: string;
  animated?: boolean;
  /** Give the mascot a little raised arm that waves hello. */
  wave?: boolean;
  /** Bigger sparkly anime-style eyes, raised brows, a wider open grin, and
   *  a snappier, more exaggerated bounce — a louder, manga-energy take on
   *  the standard face. */
  anime?: boolean;
  /** Decorative sparkle accents. Off by default so the mark reads calm
   *  enough for a finance/B2B context; opt in for lighter moments (empty
   *  states, celebratory toasts, marketing pages for the more playful
   *  products). */
  sparkle?: boolean;
};

/**
 * "Piece" — Neatve's mascot. Built from the brand's puzzle-piece mark so it
 * stays on-concept (products snapping together into one company layer),
 * just given a face so the site reads as friendly / AI-native rather than
 * purely corporate.
 */
export function Mascot({
  size = 64,
  className = "",
  animated = true,
  wave = false,
  anime = false,
  sparkle = false,
}: MascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={`mascot-piece${animated ? " mascot-piece-animated" : ""}${
        anime ? " mascot-piece-anime" : ""
      } ${className}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mascotGradient" x1="14" y1="8" x2="112" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2f7d52" />
          <stop offset="55%" stopColor="#0f8f7a" />
          <stop offset="100%" stopColor="#7bd7c7" />
        </linearGradient>
        <mask id="mascotBite">
          <rect x="0" y="0" width="120" height="120" fill="#ffffff" />
          <circle cx="18" cy="58" r="15" fill="#000000" />
        </mask>
      </defs>

      <g mask="url(#mascotBite)">
        {/* knob on top */}
        <rect x="46" y="6" width="28" height="34" rx="14" fill="url(#mascotGradient)" />
        {/* main body */}
        <rect x="14" y="30" width="92" height="82" rx="20" fill="url(#mascotGradient)" />
      </g>

      {/* face, offset toward the right half so it sits clear of the knob + bite */}
      {anime ? (
        <g>
          <path
            className="mascot-brow"
            d="M63 58c3-3 9-3 12 0"
            stroke="#0b1f16"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            className="mascot-brow"
            d="M87 58c3-3 9-3 12 0"
            stroke="#0b1f16"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />

          <g className="mascot-eye mascot-eye-anime">
            <ellipse cx="70" cy="70" rx="7.8" ry="9.8" fill="#0b1f16" />
            <circle cx="67.2" cy="65.6" r="2.7" fill="#ffffff" />
            <circle cx="73" cy="73.5" r="1.3" fill="#ffffff" opacity="0.9" />
          </g>
          <g className="mascot-eye mascot-eye-anime">
            <ellipse cx="94" cy="70" rx="7.8" ry="9.8" fill="#0b1f16" />
            <circle cx="91.2" cy="65.6" r="2.7" fill="#ffffff" />
            <circle cx="97" cy="73.5" r="1.3" fill="#ffffff" opacity="0.9" />
          </g>

          <path
            className="mascot-mouth mascot-mouth-anime"
            d="M65 87c3 10 29 10 32 0c-4 8-28 8-32 0z"
            fill="#3a1620"
          />
        </g>
      ) : (
        <g>
          <circle className="mascot-blush" cx="62" cy="83" r="5" fill="#b8863a" opacity="0.22" />
          <circle className="mascot-blush" cx="102" cy="83" r="5" fill="#b8863a" opacity="0.22" />
          <circle className="mascot-eye" cx="70" cy="70" r="5.8" fill="#0b1f16" />
          <circle className="mascot-eye" cx="94" cy="70" r="5.8" fill="#0b1f16" />
          <path
            className="mascot-mouth"
            d="M68 90c6 7 20 7 26 0"
            stroke="#0b1f16"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}

      {sparkle && !anime && (
        <>
          <circle className="mascot-sparkle mascot-sparkle-a" cx="24" cy="18" r="3.2" fill="#b8863a" />
          {!wave && (
            <circle className="mascot-sparkle mascot-sparkle-b" cx="108" cy="26" r="2.4" fill="#0f8f7a" />
          )}
        </>
      )}

      {wave && (
        <g className="mascot-arm">
          <path
            d="M95 63c3-18-1-34 9-46"
            stroke="url(#mascotGradient)"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="104" cy="17" r="8.5" fill="url(#mascotGradient)" />
        </g>
      )}
    </svg>
  );
}
