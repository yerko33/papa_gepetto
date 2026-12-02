import type { WoodPlateKind } from '../data/products';

interface WoodcraftPlateProps {
  kind: WoodPlateKind;
  title: string;
}

export function WoodcraftPlate({ kind, title }: WoodcraftPlateProps) {
  return (
    <div
      className="relative w-full h-full bg-[#EFE8DC] flex items-center justify-center overflow-hidden select-none"
      role="img"
      aria-label={`Ilustración técnica artesanal de ${title}`}
    >
      {/* Subtle warm wood-paper grain grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${kind}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#C89B6E"
              strokeWidth="0.5"
              strokeOpacity="0.35"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${kind})`} />
      </svg>

      {/* Crafted wood illustration per product */}
      <div className="relative z-10 w-4/5 h-4/5 flex items-center justify-center">
        {kind === 'silla-mesa' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            {/* Ground shadow */}
            <ellipse cx="160" cy="190" rx="115" ry="10" fill="#D8CCB9" />
            {/* Table */}
            <rect x="65" y="92" width="130" height="14" rx="5" fill="#D7AF80" stroke="#2C241E" strokeWidth="2" />
            <rect x="76" y="106" width="12" height="78" rx="4" fill="#C89B6E" stroke="#2C241E" strokeWidth="2" />
            <rect x="172" y="106" width="12" height="78" rx="4" fill="#C89B6E" stroke="#2C241E" strokeWidth="2" />
            <rect x="88" y="106" width="84" height="10" fill="#B98B5E" stroke="#2C241E" strokeWidth="1.5" />
            {/* Wooden cup on table */}
            <rect x="105" y="72" width="18" height="20" rx="3" fill="#4A6B5D" stroke="#2C241E" strokeWidth="1.75" />
            <path d="M138 92 L158 92 L152 80 L142 80 Z" fill="#C96B4B" stroke="#2C241E" strokeWidth="1.75" />
            {/* Chair */}
            <rect x="208" y="82" width="11" height="102" rx="4" fill="#C89B6E" stroke="#2C241E" strokeWidth="2" />
            <rect x="208" y="86" width="52" height="24" rx="5" fill="#D7AF80" stroke="#2C241E" strokeWidth="2" />
            <rect x="206" y="132" width="56" height="11" rx="4" fill="#D7AF80" stroke="#2C241E" strokeWidth="2" />
            <rect x="249" y="143" width="11" height="41" rx="4" fill="#C89B6E" stroke="#2C241E" strokeWidth="2" />
            {/* Dimension cue */}
            <line x1="65" y1="54" x2="195" y2="54" stroke="#7A6A5C" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="65" y1="49" x2="65" y2="59" stroke="#7A6A5C" strokeWidth="1.2" />
            <line x1="195" y1="49" x2="195" y2="59" stroke="#7A6A5C" strokeWidth="1.2" />
            <text x="130" y="48" textAnchor="middle" fontSize="10" fill="#5D4F43" fontFamily="Plus Jakarta Sans, sans-serif">
              60 cm
            </text>
          </svg>
        )}

        {kind === 'arco-pikler' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            <ellipse cx="160" cy="186" rx="115" ry="10" fill="#D8CCB9" />
            {/* Back arch */}
            <path
              d="M72 178 A88 88 0 0 1 248 178 L230 178 A70 70 0 0 0 90 178 Z"
              fill="#B98B5E"
              stroke="#2C241E"
              strokeWidth="2"
            />
            {/* Rungs */}
            {[
              [84, 154, 102, 150],
              [96, 122, 114, 120],
              [124, 98, 138, 98],
              [160, 88, 160, 88],
              [196, 98, 182, 98],
              [224, 122, 206, 120],
              [236, 154, 218, 150],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#2C241E"
                strokeWidth="7"
                strokeLinecap="round"
              />
            ))}
            {[
              [84, 154, 102, 150],
              [96, 122, 114, 120],
              [124, 98, 138, 98],
              [196, 98, 182, 98],
              [224, 122, 206, 120],
              [236, 154, 218, 150],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={`inner-${idx}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#E5C59A"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
            {/* Front arch */}
            <path
              d="M84 182 A76 76 0 0 1 236 182 L218 182 A58 58 0 0 0 102 182 Z"
              fill="#D7AF80"
              stroke="#2C241E"
              strokeWidth="2"
            />
            <circle cx="160" cy="112" r="4" fill="#4A6B5D" />
            <text x="160" y="54" textAnchor="middle" fontSize="10" fill="#5D4F43" fontFamily="Plus Jakarta Sans, sans-serif">
              85 × 45 cm · Cantos suaves
            </text>
          </svg>
        )}

        {kind === 'barra-equilibrio' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            <ellipse cx="160" cy="178" rx="125" ry="10" fill="#D8CCB9" />
            {/* Support bases */}
            <rect x="48" y="138" width="28" height="36" rx="6" fill="#C89B6E" stroke="#2C241E" strokeWidth="2" />
            <rect x="146" y="138" width="28" height="36" rx="6" fill="#4A6B5D" stroke="#2C241E" strokeWidth="2" />
            <rect x="244" y="138" width="28" height="36" rx="6" fill="#C89B6E" stroke="#2C241E" strokeWidth="2" />
            {/* Balance beams */}
            <rect x="52" y="122" width="112" height="16" rx="4" fill="#DFBB8D" stroke="#2C241E" strokeWidth="2" />
            <rect x="156" y="122" width="112" height="16" rx="4" fill="#D7AF80" stroke="#2C241E" strokeWidth="2" />
            {/* Pegs */}
            <circle cx="62" cy="130" r="3" fill="#2C241E" />
            <circle cx="160" cy="130" r="3" fill="#2C241E" />
            <circle cx="258" cy="130" r="3" fill="#2C241E" />
            {/* Stepping stone detail */}
            <path d="M52 86 L268 86" stroke="#7A6A5C" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="160" y="78" textAnchor="middle" fontSize="10" fill="#5D4F43" fontFamily="Plus Jakarta Sans, sans-serif">
              Tramos encajables 120 cm
            </text>
          </svg>
        )}

        {kind === 'ludo' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            <ellipse cx="160" cy="196" rx="95" ry="9" fill="#D8CCB9" />
            {/* Wooden board */}
            <rect x="86" y="34" width="148" height="148" rx="12" fill="#D7AF80" stroke="#2C241E" strokeWidth="2.2" />
            <rect x="96" y="44" width="128" height="128" rx="6" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            {/* 4 Corner homes */}
            <rect x="102" y="50" width="42" height="42" rx="4" fill="#C96B4B" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="176" y="50" width="42" height="42" rx="4" fill="#4A6B5D" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="102" y="124" width="42" height="42" rx="4" fill="#C89B6E" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="176" y="124" width="42" height="42" rx="4" fill="#7D8C6D" stroke="#2C241E" strokeWidth="1.5" />
            {/* Center goal */}
            <polygon points="160,96 172,108 160,120 148,108" fill="#C89B6E" stroke="#2C241E" strokeWidth="1.5" />
            {/* Wooden pawns */}
            <circle cx="115" cy="63" r="5" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            <circle cx="131" cy="79" r="5" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            <circle cx="189" cy="63" r="5" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            <circle cx="205" cy="79" r="5" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            {/* Wooden die beside board */}
            <rect x="248" y="144" width="24" height="24" rx="5" fill="#DFBB8D" stroke="#2C241E" strokeWidth="1.8" />
            <circle cx="255" cy="151" r="2" fill="#2C241E" />
            <circle cx="265" cy="161" r="2" fill="#2C241E" />
            <circle cx="260" cy="156" r="2" fill="#2C241E" />
          </svg>
        )}

        {kind === 'gato' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            <ellipse cx="160" cy="186" rx="90" ry="10" fill="#D8CCB9" />
            {/* Thick wooden slab */}
            <rect x="92" y="46" width="136" height="126" rx="14" fill="#C89B6E" stroke="#2C241E" strokeWidth="2.2" />
            <rect x="92" y="42" width="136" height="120" rx="14" fill="#DFBB8D" stroke="#2C241E" strokeWidth="2.2" />
            {/* Grid grooves */}
            <line x1="138" y1="54" x2="138" y2="150" stroke="#7A5C3E" strokeWidth="3" strokeLinecap="round" />
            <line x1="182" y1="54" x2="182" y2="150" stroke="#7A5C3E" strokeWidth="3" strokeLinecap="round" />
            <line x1="104" y1="84" x2="216" y2="84" stroke="#7A5C3E" strokeWidth="3" strokeLinecap="round" />
            <line x1="104" y1="120" x2="216" y2="120" stroke="#7A5C3E" strokeWidth="3" strokeLinecap="round" />
            {/* O pieces */}
            <circle cx="118" cy="66" r="10" fill="none" stroke="#4A6B5D" strokeWidth="5" />
            <circle cx="160" cy="102" r="10" fill="none" stroke="#4A6B5D" strokeWidth="5" />
            <circle cx="202" cy="138" r="10" fill="none" stroke="#4A6B5D" strokeWidth="5" />
            {/* X pieces */}
            <path d="M152 58 L168 74 M168 58 L152 74" stroke="#C96B4B" strokeWidth="5" strokeLinecap="round" />
            <path d="M110 130 L126 146 M126 130 L110 146" stroke="#C96B4B" strokeWidth="5" strokeLinecap="round" />
          </svg>
        )}

        {kind === 'cajas-grabadas' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            <ellipse cx="160" cy="184" rx="108" ry="10" fill="#D8CCB9" />
            {/* Box body */}
            <rect x="76" y="84" width="168" height="90" rx="8" fill="#D7AF80" stroke="#2C241E" strokeWidth="2" />
            {/* Lid */}
            <rect x="70" y="68" width="180" height="20" rx="6" fill="#DFBB8D" stroke="#2C241E" strokeWidth="2" />
            {/* Handle cutout */}
            <rect x="136" y="102" width="48" height="12" rx="6" fill="#7A5C3E" stroke="#2C241E" strokeWidth="1.5" />
            {/* Engraved nameplate area */}
            <rect x="108" y="128" width="104" height="30" rx="4" fill="#EFE8DC" stroke="#A67B51" strokeWidth="1.2" strokeDasharray="3 2" />
            <text
              x="160"
              y="147"
              textAnchor="middle"
              fontSize="13"
              fontStyle="italic"
              fill="#2C241E"
              fontFamily="Fraunces, Georgia, serif"
            >
              Sofía · 2026
            </text>
          </svg>
        )}

        {kind === 'centros-educativos' && (
          <svg viewBox="0 0 320 220" className="w-full h-full">
            <ellipse cx="160" cy="188" rx="122" ry="10" fill="#D8CCB9" />
            {/* Montessori low shelf */}
            <rect x="48" y="82" width="136" height="94" rx="6" fill="#D7AF80" stroke="#2C241E" strokeWidth="2" />
            <rect x="56" y="92" width="56" height="34" rx="3" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="120" y="92" width="56" height="34" rx="3" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="56" y="134" width="56" height="34" rx="3" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            <rect x="120" y="134" width="56" height="34" rx="3" fill="#FAF7F2" stroke="#2C241E" strokeWidth="1.5" />
            {/* Wooden trays / blocks inside shelf */}
            <rect x="66" y="110" width="22" height="12" rx="2" fill="#4A6B5D" />
            <circle cx="148" cy="112" r="8" fill="#C96B4B" />
            <rect x="68" y="150" width="32" height="12" rx="2" fill="#C89B6E" />
            {/* Therapy step / ramp module beside */}
            <polygon points="200,176 274,176 274,116" fill="#DFBB8D" stroke="#2C241E" strokeWidth="2" strokeLinejoin="round" />
            <rect x="200" y="170" width="74" height="8" rx="3" fill="#B98B5E" stroke="#2C241E" strokeWidth="1.5" />
            <text x="160" y="56" textAnchor="middle" fontSize="10" fill="#5D4F43" fontFamily="Plus Jakarta Sans, sans-serif">
              Módulos a medida para salas
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
