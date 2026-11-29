import type { CSSProperties, ReactElement } from "react";
import type { Product, WelcomeDrink, Zone } from "../data/catalog";

/* ---------------------------------------------------------------- Logo */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? " logo--light" : ""}`}>
      <span className="logo__casa">CASA</span>
      <span className="logo__aura">Aura</span>
      <span className="logo__est">est. 2016</span>
    </span>
  );
}

/* ---------------------------------------------------------------- Face map */
const ZONE_SHAPES: Record<Zone, ReactElement> = {
  testa: <ellipse cx="200" cy="148" rx="78" ry="30" />,
  olhos: (
    <g>
      <ellipse cx="152" cy="216" rx="34" ry="15" />
      <ellipse cx="248" cy="216" rx="34" ry="15" />
    </g>
  ),
  nariz: <ellipse cx="200" cy="250" rx="17" ry="34" />,
  macas: (
    <g>
      <ellipse cx="136" cy="266" rx="32" ry="30" />
      <ellipse cx="264" cy="266" rx="32" ry="30" />
    </g>
  ),
  labios: <ellipse cx="200" cy="312" rx="36" ry="15" />,
  queixo: <ellipse cx="200" cy="350" rx="30" ry="14" />,
  mandibula: (
    <path d="M104 290 Q128 352 200 368 Q272 352 296 290" fill="none" strokeWidth="18" strokeLinecap="round" />
  ),
  pescoco: <ellipse cx="200" cy="424" rx="44" ry="34" />,
};

type FaceMapProps = {
  primary?: Zone[];
  secondary?: Zone[];
  pulseKey?: string;
  className?: string;
};

export function FaceMap({ primary = [], secondary = [], pulseKey, className }: FaceMapProps) {
  return (
    <svg viewBox="0 0 400 480" className={`facemap ${className ?? ""}`} role="img" aria-label="Mapa facial com as áreas tratadas">
      <defs>
        <radialGradient id="skinGlow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#FBF3EA" />
          <stop offset="100%" stopColor="#EBDCCB" />
        </radialGradient>
        <filter id="zoneBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* pescoço e ombros */}
      <path d="M158 352 C160 392 154 430 120 462 L280 462 C246 430 240 392 242 352" fill="url(#skinGlow)" stroke="#2C3E35" strokeWidth="1.6" />
      {/* rosto */}
      <path
        d="M200 64 C284 64 316 132 316 206 C316 290 270 360 200 372 C130 360 84 290 84 206 C84 132 116 64 200 64 Z"
        fill="url(#skinGlow)"
        stroke="#2C3E35"
        strokeWidth="1.8"
      />
      {/* orelhas */}
      <path d="M86 214 C70 206 66 244 90 256" fill="none" stroke="#2C3E35" strokeWidth="1.6" />
      <path d="M314 214 C330 206 334 244 310 256" fill="none" stroke="#2C3E35" strokeWidth="1.6" />

      {/* zonas tratadas */}
      <g key={`p-${pulseKey ?? ""}`} className="facemap__zones facemap__zones--primary" filter="url(#zoneBlur)">
        {primary.map((z) => (
          <g key={z} fill="#6F8F76" stroke="#6F8F76">
            {ZONE_SHAPES[z]}
          </g>
        ))}
      </g>
      <g key={`s-${pulseKey ?? ""}`} className="facemap__zones facemap__zones--secondary" filter="url(#zoneBlur)">
        {secondary.map((z) => (
          <g key={z} fill="#C69A64" stroke="#C69A64">
            {ZONE_SHAPES[z]}
          </g>
        ))}
      </g>

      {/* faixa de spa */}
      <path d="M92 150 C120 92 280 92 308 150 C290 120 110 120 92 150 Z" fill="#F4EEE4" stroke="#2C3E35" strokeWidth="1.6" />
      <path d="M96 140 C130 104 270 104 304 140" fill="none" stroke="#2C3E35" strokeWidth="1" strokeDasharray="3 6" opacity=".55" />
      <path d="M96 150 C80 70 150 30 200 30 C250 30 320 70 304 150 C300 100 250 86 200 86 C150 86 100 100 96 150 Z" fill="#E9DFD1" stroke="#2C3E35" strokeWidth="1.6" />

      {/* sobrancelhas e olhos fechados */}
      <path d="M124 190 Q152 176 182 186" fill="none" stroke="#2C3E35" strokeWidth="2" strokeLinecap="round" />
      <path d="M218 186 Q248 176 276 190" fill="none" stroke="#2C3E35" strokeWidth="2" strokeLinecap="round" />
      <path d="M128 214 Q152 230 178 214" fill="none" stroke="#2C3E35" strokeWidth="2" strokeLinecap="round" />
      <path d="M222 214 Q248 230 272 214" fill="none" stroke="#2C3E35" strokeWidth="2" strokeLinecap="round" />
      <g stroke="#2C3E35" strokeWidth="1.4" strokeLinecap="round">
        <path d="M138 222 l-4 7" /><path d="M152 226 l-1 8" /><path d="M166 222 l3 7" />
        <path d="M234 222 l-3 7" /><path d="M248 226 l1 8" /><path d="M262 222 l4 7" />
      </g>
      {/* nariz */}
      <path d="M200 214 Q195 250 186 266 Q200 276 214 266" fill="none" stroke="#2C3E35" strokeWidth="1.8" strokeLinecap="round" />
      {/* boca */}
      <path d="M172 308 Q186 300 200 305 Q214 300 228 308 Q200 326 172 308 Z" fill="#D9A79A" stroke="#2C3E35" strokeWidth="1.6" />
      <path d="M174 309 Q200 314 226 309" fill="none" stroke="#2C3E35" strokeWidth="1.2" />
      {/* rubor */}
      <ellipse cx="134" cy="276" rx="22" ry="11" fill="#E7B9A9" opacity=".45" />
      <ellipse cx="266" cy="276" rx="22" ry="11" fill="#E7B9A9" opacity=".45" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Botanical */
export function Eucalyptus({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 260" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <path d="M60 256 C58 190 66 120 52 8" fill="none" stroke="#5E6F63" strokeWidth="2.2" strokeLinecap="round" />
      {[
        [56, 230, -1], [60, 200, 1], [57, 172, -1], [61, 144, 1], [57, 116, -1], [58, 88, 1], [55, 62, -1], [54, 38, 1],
      ].map(([x, y, side], i) => (
        <ellipse
          key={i}
          cx={x + side * 18}
          cy={y}
          rx="17"
          ry="12"
          transform={`rotate(${side * -24} ${x + side * 18} ${y})`}
          fill={i % 2 ? "#A3B5A2" : "#8FA593"}
          stroke="#5E6F63"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

export function Seal({ text, className }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={`seal ${className ?? ""}`} aria-hidden="true">
      <defs>
        <path id="sealCircle" d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
      </defs>
      <circle cx="80" cy="80" r="76" fill="#F6F2EB" stroke="#2C3E35" strokeWidth="1.4" />
      <g className="seal__ring">
        <text fontFamily="DM Mono, monospace" fontSize="11.5" letterSpacing="3.2" fill="#2C3E35">
          <textPath href="#sealCircle">{text}</textPath>
        </text>
      </g>
      <circle cx="80" cy="80" r="30" fill="#2C3E35" />
      <path d="M68 96 V80 a12 12 0 0 1 24 0 V96" fill="none" stroke="#E9D9C2" strokeWidth="2" />
      <circle cx="80" cy="80" r="4" fill="#B8956A" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Petal progress */
export function PetalProgress({ done }: { done: number }) {
  const petals = [0, 90, 180, 270];
  return (
    <svg viewBox="0 0 64 64" className="petals" role="img" aria-label={`${done} de 4 etapas concluídas`}>
      <circle cx="32" cy="32" r="30" fill="#F6F2EB" stroke="#2C3E35" strokeWidth="1.4" />
      {petals.map((rot, i) => (
        <path
          key={rot}
          d="M32 32 C24 22 26 10 32 6 C38 10 40 22 32 32 Z"
          transform={`rotate(${rot + 45} 32 32)`}
          fill={i < done ? "#6F8F76" : "#EDE5D8"}
          stroke="#2C3E35"
          strokeWidth="1.2"
          className="petals__petal"
        />
      ))}
      <circle cx="32" cy="32" r="4.5" fill="#B8956A" stroke="#2C3E35" strokeWidth="1" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Drinks */
export function DrinkArt({ drink }: { drink: WelcomeDrink }) {
  const c = drink.color;
  if (drink.kind === "cup") {
    return (
      <svg viewBox="0 0 120 120" className="drink-art" aria-hidden="true">
        <g className="steam" stroke="#B8A58C" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M48 34 C42 26 54 20 48 10" />
          <path d="M62 34 C56 24 68 18 62 6" />
          <path d="M76 34 C70 26 82 20 76 12" />
        </g>
        <ellipse cx="60" cy="100" rx="44" ry="8" fill="#E2D8C8" stroke="#2C3E35" strokeWidth="1.4" />
        <path d="M24 46 H96 C96 76 82 96 60 96 C38 96 24 76 24 46 Z" fill="#FBF8F2" stroke="#2C3E35" strokeWidth="1.6" />
        <ellipse cx="60" cy="47" rx="34" ry="6" fill={c} stroke="#2C3E35" strokeWidth="1.2" />
        <path d="M95 56 C112 56 112 78 92 78" fill="none" stroke="#2C3E35" strokeWidth="1.6" />
      </svg>
    );
  }
  if (drink.kind === "bottle") {
    return (
      <svg viewBox="0 0 120 120" className="drink-art" aria-hidden="true">
        <ellipse cx="60" cy="108" rx="24" ry="5" fill="#E2D8C8" />
        <rect x="52" y="8" width="16" height="14" rx="3" fill="#B8956A" stroke="#2C3E35" strokeWidth="1.4" />
        <path d="M52 22 H68 V36 C80 42 82 50 82 60 V102 a6 6 0 0 1 -6 6 H44 a6 6 0 0 1 -6 -6 V60 C38 50 40 42 52 36 Z" fill={c} stroke="#2C3E35" strokeWidth="1.6" />
        <rect x="42" y="62" width="36" height="24" rx="3" fill="#F6F2EB" stroke="#2C3E35" strokeWidth="1.2" />
        <text x="60" y="78" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="12" fill="#2C3E35">aura</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className="drink-art" aria-hidden="true">
      <ellipse cx="60" cy="108" rx="30" ry="5" fill="#E2D8C8" />
      <path d="M34 22 H86 L80 104 a6 6 0 0 1 -6 6 H46 a6 6 0 0 1 -6 -6 Z" fill="#FDFCF9" fillOpacity=".7" stroke="#2C3E35" strokeWidth="1.6" />
      <path d="M37 46 H83 L79 103 a4 4 0 0 1 -4 4 H45 a4 4 0 0 1 -4 -4 Z" fill={c} fillOpacity=".85" />
      <circle cx="52" cy="70" r="4" fill="#fff" opacity=".7" />
      <circle cx="66" cy="86" r="3" fill="#fff" opacity=".7" />
      <path d="M70 14 L58 60" stroke="#8FA593" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="72" cy="14" rx="9" ry="5" fill="#8FA593" transform="rotate(-30 72 14)" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Products */
export function ProductArt({ product }: { product: Product }) {
  const c = product.color;
  const label = (
    <text x="50" y="0" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="11" fill="#2C3E35">
      aura
    </text>
  );
  switch (product.shape) {
    case "dropper":
      return (
        <svg viewBox="0 0 100 140" className="product-art" aria-hidden="true">
          <rect x="42" y="4" width="16" height="24" rx="8" fill="#2C3E35" />
          <rect x="38" y="26" width="24" height="14" rx="2" fill="#B8956A" stroke="#2C3E35" strokeWidth="1.2" />
          <path d="M30 46 C30 40 70 40 70 46 V128 a6 6 0 0 1 -6 6 H36 a6 6 0 0 1 -6 -6 Z" fill={c} stroke="#2C3E35" strokeWidth="1.5" />
          <rect x="34" y="76" width="32" height="30" rx="2" fill="#F6F2EB" stroke="#2C3E35" strokeWidth="1" />
          <g transform="translate(0 95)">{label}</g>
        </svg>
      );
    case "tube":
      return (
        <svg viewBox="0 0 100 140" className="product-art" aria-hidden="true">
          <rect x="36" y="110" width="28" height="26" rx="4" fill="#2C3E35" />
          <path d="M26 8 H74 L66 112 H34 Z" fill={c} stroke="#2C3E35" strokeWidth="1.5" />
          <path d="M26 8 H74" stroke="#2C3E35" strokeWidth="3" />
          <text x="50" y="64" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9" fill="#2C3E35">FPS 50</text>
          <g transform="translate(0 82)">{label}</g>
        </svg>
      );
    case "jar":
      return (
        <svg viewBox="0 0 100 140" className="product-art" aria-hidden="true">
          <rect x="18" y="60" width="64" height="18" rx="4" fill="#B8956A" stroke="#2C3E35" strokeWidth="1.4" />
          <path d="M20 78 H80 V124 a10 10 0 0 1 -10 10 H30 a10 10 0 0 1 -10 -10 Z" fill={c} stroke="#2C3E35" strokeWidth="1.5" />
          <g transform="translate(0 110)">{label}</g>
        </svg>
      );
    case "pump":
      return (
        <svg viewBox="0 0 100 140" className="product-art" aria-hidden="true">
          <path d="M50 6 H70 V14 H56 V26" fill="none" stroke="#2C3E35" strokeWidth="3" strokeLinecap="round" />
          <rect x="42" y="24" width="16" height="16" rx="2" fill="#2C3E35" />
          <rect x="28" y="40" width="44" height="94" rx="10" fill={c} stroke="#2C3E35" strokeWidth="1.5" />
          <rect x="32" y="74" width="36" height="34" rx="2" fill="#F6F2EB" stroke="#2C3E35" strokeWidth="1" />
          <g transform="translate(0 95)">{label}</g>
        </svg>
      );
    case "stone":
      return (
        <svg viewBox="0 0 100 140" className="product-art" aria-hidden="true">
          <path
            d="M18 92 C18 62 34 50 50 50 C66 50 82 62 82 92 C82 112 70 120 62 112 C56 106 44 106 38 112 C30 120 18 112 18 92 Z"
            fill={c}
            stroke="#2C3E35"
            strokeWidth="1.5"
          />
          <path d="M34 74 C40 66 52 64 60 68" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
        </svg>
      );
  }
}

/* ---------------------------------------------------------------- Facade */
export function Facade({ name, tone }: { name: string; tone: string }) {
  const style = { "--tone": tone } as CSSProperties;
  return (
    <svg viewBox="0 0 320 200" className="facade" style={style} aria-hidden="true">
      <rect x="0" y="0" width="320" height="200" fill="#EFE8DC" />
      <rect x="22" y="24" width="276" height="160" fill="#F8F4EE" stroke="#2C3E35" strokeWidth="1.4" />
      <rect x="22" y="24" width="276" height="26" fill={tone} />
      <text x="160" y="42" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="15" letterSpacing="3" fill="#F6F2EB">
        CASA AURA · {name.toUpperCase()}
      </text>
      {/* janelas caneladas */}
      {[44, 222].map((x) => (
        <g key={x}>
          <rect x={x} y="70" width="54" height="76" rx="27" fill="#E5DED2" stroke="#2C3E35" strokeWidth="1.2" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={x + 8 + i * 8} y1="76" x2={x + 8 + i * 8} y2="144" stroke="#C9BFAF" strokeWidth="1" />
          ))}
          <rect x={x - 4} y="146" width="62" height="6" fill="#2C3E35" />
        </g>
      ))}
      {/* porta em arco */}
      <path d="M128 184 V102 a32 32 0 0 1 64 0 V184" fill={tone} stroke="#2C3E35" strokeWidth="1.4" />
      <path d="M136 184 V104 a24 24 0 0 1 48 0 V184" fill="#F2E6D3" opacity=".25" />
      <circle cx="182" cy="146" r="2.5" fill="#B8956A" />
      <rect x="140" y="112" width="40" height="12" rx="2" fill="#F6F2EB" />
      <text x="160" y="121" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="7" fill="#2C3E35">ABERTO</text>
      {/* vasos */}
      {[106, 214].map((x) => (
        <g key={x}>
          <path d={`M${x - 10} 184 L${x - 8} 164 H${x + 8} L${x + 10} 184 Z`} fill="#C9A27A" stroke="#2C3E35" strokeWidth="1.2" />
          <ellipse cx={x - 6} cy="152" rx="6" ry="12" fill="#8FA593" stroke="#2C3E35" strokeWidth="1" transform={`rotate(-18 ${x - 6} 152)`} />
          <ellipse cx={x + 6} cy="150" rx="6" ry="13" fill="#A3B5A2" stroke="#2C3E35" strokeWidth="1" transform={`rotate(16 ${x + 6} 150)`} />
          <ellipse cx={x} cy="144" rx="5" ry="14" fill="#8FA593" stroke="#2C3E35" strokeWidth="1" />
        </g>
      ))}
      <rect x="0" y="184" width="320" height="16" fill="#D9CFBF" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Icons */
export const IconClose = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const IconCalendar = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3.5" y="5" width="17" height="15" rx="3" />
    <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
    <circle cx="12" cy="15" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCheck = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconArrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
