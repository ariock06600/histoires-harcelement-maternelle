import React from 'react';

export type SpaceBackdropVariant =
  | 'station_window'
  | 'sun_planet'
  | 'shadow_planet'
  | 'spaceship_bridge'
  | 'lunar_base'
  | 'prisma_planet'
  | 'mystery_planet'
  | 'station_atelier'
  | 'comet_observatory'
  | 'mars_dunes'
  | 'nova_corridor'
  | 'base_etoile';

export type AstronautMood =
  | 'happy'
  | 'proud'
  | 'sad'
  | 'crying'
  | 'angry'
  | 'scared'
  | 'calm'
  | 'firm'
  | 'surprised';

export type RobotMood = 'happy' | 'sad' | 'lonely' | 'proud' | 'protective';

export function SpaceBackdrop({
  variant = 'station_window',
  bright = true,
}: {
  variant?: SpaceBackdropVariant;
  bright?: boolean;
}) {
  const skyTop =
    variant === 'mars_dunes'
      ? '#431407'
      : variant === 'prisma_planet'
        ? '#312E81'
        : variant === 'sun_planet'
          ? '#1E3A8A'
          : variant === 'shadow_planet'
            ? bright
              ? '#1E293B'
              : '#0F172A'
            : variant === 'nova_corridor'
              ? bright
                ? '#1E293B'
                : '#334155'
              : '#172554';

  const groundFill =
    variant === 'mars_dunes'
      ? '#EA580C'
      : variant === 'prisma_planet'
        ? '#5EEAD4'
        : variant === 'sun_planet'
          ? '#FDE047'
          : variant === 'shadow_planet'
            ? '#475569'
            : variant === 'lunar_base'
              ? '#CBD5E1'
              : variant === 'mystery_planet'
                ? '#6D28D9'
                : '#E2E8F0';

  const groundBack =
    variant === 'mars_dunes'
      ? '#FB923C'
      : variant === 'prisma_planet'
        ? '#A7F3D0'
        : variant === 'sun_planet'
          ? '#FEF08A'
          : variant === 'shadow_planet'
            ? '#64748B'
            : variant === 'lunar_base'
              ? '#E2E8F0'
              : variant === 'mystery_planet'
                ? '#8B5CF6'
                : '#CBD5E1';

  const isIndoor =
    variant === 'station_window' ||
    variant === 'spaceship_bridge' ||
    variant === 'station_atelier' ||
    variant === 'comet_observatory' ||
    variant === 'nova_corridor' ||
    variant === 'base_etoile';

  return (
    <g>
      {/* Cosmic Sky */}
      <rect x="0" y="0" width="800" height="500" fill={skyTop} />

      {/* Soft Nebula Glow */}
      <ellipse
        cx="220"
        cy="120"
        rx="210"
        ry="95"
        fill={variant === 'mars_dunes' ? '#FB923C' : variant === 'prisma_planet' ? '#EC4899' : '#6366F1'}
        opacity={bright ? 0.22 : 0.1}
      />
      <ellipse
        cx="610"
        cy="150"
        rx="180"
        ry="85"
        fill={variant === 'sun_planet' ? '#FACC15' : '#38BDF8'}
        opacity={bright ? 0.2 : 0.08}
      />

      {/* Twinkling Stars */}
      <g opacity={bright ? 0.92 : 0.55}>
        {[
          [68, 52, 2.5],
          [145, 92, 2],
          [238, 44, 3],
          [320, 78, 1.8],
          [412, 42, 2.8],
          [510, 86, 2],
          [595, 48, 2.6],
          [690, 74, 3],
          [748, 128, 2],
          [92, 165, 2],
          [462, 138, 2.2],
          [660, 165, 2.4],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 3 === 0 ? '#FEF08A' : '#FFFFFF'} />
        ))}
      </g>

      {/* Distant Ringed Planet in Sky */}
      <g transform="translate(650, 102)" opacity="0.92">
        <circle
          cx="0"
          cy="0"
          r="34"
          fill={variant === 'mars_dunes' ? '#FDE68A' : variant === 'prisma_planet' ? '#F472B6' : '#60A5FA'}
        />
        <ellipse
          cx="0"
          cy="2"
          rx="54"
          ry="13"
          fill="none"
          stroke="#FEF08A"
          strokeWidth="5"
          transform="rotate(-16)"
          opacity="0.85"
        />
      </g>

      {/* Secondary Small Moon */}
      <circle
        cx="132"
        cy="86"
        r="20"
        fill={variant === 'sun_planet' ? '#FDE047' : '#E2E8F0'}
        opacity="0.9"
      />
      <circle cx="126" cy="82" r="4" fill="#94A3B8" opacity="0.45" />
      <circle cx="139" cy="92" r="3" fill="#94A3B8" opacity="0.45" />

      {/* Indoor Station / Spaceship Architecture */}
      {isIndoor ? (
        <g>
          {/* Curved Station Wall Panels */}
          <path
            d="M 0 0 L 800 0 L 800 500 L 0 500 Z M 120 55 C 120 35, 680 35, 680 55 L 680 250 C 680 272, 120 272, 120 250 Z"
            fill={variant === 'nova_corridor' && !bright ? '#475569' : '#EEF2F7'}
            fillRule="evenodd"
          />
          {/* Window Frame */}
          <rect
            x="116"
            y="42"
            width="568"
            height="226"
            rx="38"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="12"
          />
          <rect
            x="126"
            y="52"
            width="548"
            height="206"
            rx="30"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="4"
          />

          {/* Station Floor */}
          <rect x="0" y="336" width="800" height="164" fill="#DCE4EE" />
          <line x1="0" y1="336" x2="800" y2="336" stroke="#94A3B8" strokeWidth="4" />

          {/* Floor guide strips */}
          <path d="M 90 500 L 175 336" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M 400 500 L 400 336" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M 710 500 L 625 336" stroke="#CBD5E1" strokeWidth="3" />

          {/* Warm cozy rug or bridge console */}
          {variant === 'spaceship_bridge' && (
            <g>
              <rect x="260" y="294" width="280" height="52" rx="14" fill="#334155" stroke="#1E293B" strokeWidth="3" />
              <circle cx="300" cy="320" r="9" fill="#38BDF8" />
              <circle cx="332" cy="320" r="9" fill="#FACC15" />
              <circle cx="364" cy="320" r="9" fill="#4ADE80" />
              <rect x="405" y="308" width="110" height="24" rx="6" fill="#0EA5E9" opacity="0.85" />
            </g>
          )}

          {variant === 'base_etoile' && (
            <g>
              <ellipse cx="400" cy="420" rx="280" ry="52" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="3" />
            </g>
          )}

          {variant === 'nova_corridor' && (
            <g>
              {/* Corridor ceiling lamps */}
              <circle cx="220" cy="24" r="10" fill={bright ? '#FDE047' : '#94A3B8'} />
              <circle cx="400" cy="24" r="10" fill={bright ? '#FDE047' : '#94A3B8'} />
              <circle cx="580" cy="24" r="10" fill={bright ? '#FDE047' : '#94A3B8'} />
            </g>
          )}

          {variant === 'comet_observatory' && (
            <g>
              {/* Passing Glowing Comet */}
              <path d="M 220 110 Q 340 125 465 92" stroke="#93C5FD" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
              <circle cx="468" cy="92" r="11" fill="#FEF08A" />
              <circle cx="468" cy="92" r="19" fill="#FEF08A" opacity="0.3" />
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* Outdoor Planetary Horizon & Hills */}
          <path d="M 0 322 Q 190 258 410 308 T 800 286 L 800 390 L 0 390 Z" fill={groundBack} />
          <path d="M 0 344 Q 240 315 470 350 T 800 335 L 800 500 L 0 500 Z" fill={groundFill} />

          {/* Lunar / Martian Craters */}
          {(variant === 'lunar_base' || variant === 'mars_dunes' || variant === 'shadow_planet') && (
            <g opacity="0.35">
              <ellipse cx="165" cy="412" rx="46" ry="14" fill="#1E293B" />
              <ellipse cx="590" cy="434" rx="58" ry="16" fill="#1E293B" />
              <ellipse cx="380" cy="456" rx="34" ry="10" fill="#1E293B" />
            </g>
          )}

          {/* Lunar Glass Dome in Background */}
          {variant === 'lunar_base' && (
            <g transform="translate(565, 212)">
              <path d="M 0 110 A 85 85 0 0 1 170 110 Z" fill="#E0F2FE" opacity="0.6" stroke="#93C5FD" strokeWidth="4" />
              <rect x="-8" y="108" width="186" height="16" rx="6" fill="#94A3B8" />
              <rect x="65" y="70" width="40" height="38" rx="8" fill="#FEF08A" opacity="0.75" />
            </g>
          )}

          {/* Colorful Crystal Hills on Prisma & Mystery Planet */}
          {(variant === 'prisma_planet' || variant === 'mystery_planet') && (
            <g>
              <polygon points="88,332 108,260 128,332" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
              <polygon points="118,336 134,288 150,336" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
              <polygon points="658,334 680,256 704,334" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
              <polygon points="694,336 712,282 732,336" fill="#C084FC" stroke="#7C3AED" strokeWidth="2.5" />
            </g>
          )}

          {/* Singing Golden Crystals on Sun Planet */}
          {variant === 'sun_planet' && (
            <g>
              <polygon points="110,338 128,274 146,338" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
              <polygon points="650,336 672,266 694,336" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            </g>
          )}
        </g>
      )}
    </g>
  );
}

export function AstronautCharacter({
  mood = 'happy',
  suitColor = '#3B5BDB',
  accentColor = '#F59E0B',
  skinColor = '#F4C7A1',
  hairColor = '#3E2723',
  facing = 'right',
  scale = 1,
  holding,
}: {
  mood?: AstronautMood;
  suitColor?: string;
  accentColor?: string;
  skinColor?: string;
  hairColor?: string;
  facing?: 'left' | 'right';
  scale?: number;
  holding?: 'compass' | 'star' | 'meteor' | 'shield' | 'lantern' | 'crystal' | 'cookie' | 'tablet';
}) {
  const flip = facing === 'left' ? 'translate(120, 0) scale(-1, 1)' : '';

  return (
    <g transform={`scale(${scale})`}>
      <g transform={flip}>
        {/* Shadow */}
        <ellipse cx="60" cy="156" rx="34" ry="8" fill="#0F172A" opacity="0.2" />

        {/* Backpack */}
        <rect x="20" y="78" width="22" height="44" rx="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />

        {/* Legs & Boots */}
        <rect x="40" y="122" width="16" height="24" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
        <rect x="64" y="122" width="16" height="24" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
        <rect x="36" y="140" width="24" height="14" rx="6" fill={suitColor} stroke="#1E293B" strokeWidth="2.5" />
        <rect x="62" y="140" width="24" height="14" rx="6" fill={suitColor} stroke="#1E293B" strokeWidth="2.5" />

        {/* Space Suit Torso */}
        <rect x="33" y="74" width="54" height="54" rx="18" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
        {/* Suit Stripe & Chest Badge */}
        <rect x="36" y="96" width="48" height="10" fill={suitColor} />
        <rect x="47" y="81" width="26" height="14" rx="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
        <circle cx="55" cy="88" r="3" fill={accentColor} />
        <circle cx="65" cy="88" r="3" fill="#38BDF8" />

        {/* Arms */}
        {mood === 'proud' || mood === 'happy' ? (
          <>
            <path d="M 34 86 Q 16 74 22 60" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M 34 86 Q 16 74 22 60" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="22" cy="59" r="7" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
            <path d="M 86 86 Q 104 78 99 66" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M 86 86 Q 104 78 99 66" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="99" cy="65" r="7" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
          </>
        ) : mood === 'firm' ? (
          <>
            <path d="M 34 88 L 22 108" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" />
            <circle cx="22" cy="110" r="7" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
            {/* Firm outstretched STOP/NON hand */}
            <path d="M 86 88 L 112 86" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" />
            <circle cx="114" cy="86" r="8" fill={accentColor} stroke="#1E293B" strokeWidth="2" />
          </>
        ) : (
          <>
            <path d="M 34 88 Q 22 104 26 116" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" fill="none" />
            <circle cx="26" cy="117" r="7" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
            <path d="M 86 88 Q 98 104 94 116" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" fill="none" />
            <circle cx="94" cy="117" r="7" fill={suitColor} stroke="#1E293B" strokeWidth="2" />
          </>
        )}

        {/* Helmet Collar */}
        <rect x="38" y="68" width="44" height="10" rx="5" fill={suitColor} stroke="#1E293B" strokeWidth="2" />

        {/* Outer Space Helmet Bubble */}
        <circle cx="60" cy="40" r="34" fill="#E0F2FE" fillOpacity="0.45" stroke="#94A3B8" strokeWidth="3.5" />

        {/* Head inside helmet */}
        <circle cx="60" cy="42" r="23" fill={skinColor} stroke="#7C5A43" strokeWidth="1.5" />

        {/* Hair tuft */}
        <path
          d="M 38 38 C 38 20, 82 20, 82 38 C 74 28, 66 26, 60 28 C 52 25, 44 29, 38 38 Z"
          fill={hairColor}
        />

        {/* Expressive Eyes & Eyebrows */}
        {mood === 'calm' ? (
          <>
            <path d="M 48 42 Q 52 46 56 42" stroke="#2B2520" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 66 42 Q 70 46 74 42" stroke="#2B2520" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="52" cy="41" r={mood === 'scared' || mood === 'surprised' ? 4 : 3.2} fill="#2B2520" />
            <circle cx="70" cy="41" r={mood === 'scared' || mood === 'surprised' ? 4 : 3.2} fill="#2B2520" />
            <circle cx="53" cy="39.8" r="1.1" fill="#FFFFFF" />
            <circle cx="71" cy="39.8" r="1.1" fill="#FFFFFF" />
          </>
        )}

        {mood === 'angry' || mood === 'firm' ? (
          <>
            <line x1="46" y1="33" x2="57" y2="36" stroke="#2B2520" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="76" y1="33" x2="65" y2="36" stroke="#2B2520" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : mood === 'sad' || mood === 'crying' || mood === 'scared' ? (
          <>
            <line x1="46" y1="36" x2="56" y2="33" stroke="#2B2520" strokeWidth="2" strokeLinecap="round" />
            <line x1="76" y1="36" x2="66" y2="33" stroke="#2B2520" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : null}

        {/* Cheeks */}
        <circle cx="44" cy="48" r="4" fill="#FB7185" opacity={mood === 'angry' ? 0.65 : 0.35} />
        <circle cx="76" cy="48" r="4" fill="#FB7185" opacity={mood === 'angry' ? 0.65 : 0.35} />

        {/* Tears if crying */}
        {mood === 'crying' && (
          <>
            <path d="M 49 46 Q 46 53 49 56 Q 52 53 49 46 Z" fill="#38BDF8" />
            <path d="M 73 46 Q 70 53 73 56 Q 76 53 73 46 Z" fill="#38BDF8" />
          </>
        )}

        {/* Mouth */}
        {mood === 'happy' || mood === 'proud' ? (
          <path d="M 52 51 Q 61 60 70 51" stroke="#2B2520" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        ) : mood === 'calm' ? (
          <path d="M 54 52 Q 61 56 68 52" stroke="#2B2520" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        ) : mood === 'sad' || mood === 'crying' ? (
          <path d="M 53 56 Q 61 49 69 56" stroke="#2B2520" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        ) : mood === 'angry' ? (
          <path d="M 53 55 Q 61 50 69 55" stroke="#2B2520" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        ) : mood === 'firm' ? (
          <line x1="54" y1="53" x2="68" y2="53" stroke="#2B2520" strokeWidth="2.8" strokeLinecap="round" />
        ) : (
          <ellipse cx="61" cy="53" rx="4.5" ry="5.5" fill="#2B2520" />
        )}

        {/* Helmet glass shine */}
        <path d="M 38 22 Q 46 14 58 14" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.75" />

        {/* Optional Held Prop */}
        {holding === 'compass' && (
          <g transform="translate(88, 92) scale(0.45)">
            <EmotionCompass />
          </g>
        )}
        {holding === 'star' && (
          <g transform="translate(92, 62) scale(0.55)">
            <WordStar />
          </g>
        )}
        {holding === 'meteor' && (
          <g transform="translate(92, 74) scale(0.55)">
            <WordMeteorite />
          </g>
        )}
        {holding === 'shield' && (
          <g transform="translate(94, 58) scale(0.6)">
            <NonShield />
          </g>
        )}
        {holding === 'lantern' && (
          <g transform="translate(94, 72) scale(0.6)">
            <KindnessLantern lit />
          </g>
        )}
        {holding === 'crystal' && (
          <g transform="translate(92, 72) scale(0.7)">
            <CrystalGem color="#FACC15" />
          </g>
        )}
        {holding === 'cookie' && (
          <g transform="translate(96, 86)">
            <circle cx="0" cy="0" r="11" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="-3" cy="-2" r="2" fill="#78350F" />
            <circle cx="4" cy="2" r="2" fill="#78350F" />
          </g>
        )}
        {holding === 'tablet' && (
          <rect x="86" y="84" width="22" height="28" rx="4" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
        )}
      </g>
    </g>
  );
}

export function LittleRobotCharacter({
  mood = 'happy',
  bodyColor = '#38BDF8',
  facing = 'right',
  scale = 1,
  lightOn = true,
}: {
  mood?: RobotMood;
  bodyColor?: string;
  facing?: 'left' | 'right';
  scale?: number;
  lightOn?: boolean;
}) {
  const flip = facing === 'left' ? 'translate(105, 0) scale(-1, 1)' : '';

  return (
    <g transform={`scale(${scale})`}>
      <g transform={flip}>
        <ellipse cx="52" cy="138" rx="30" ry="7" fill="#0F172A" opacity="0.22" />

        {/* Antenna */}
        <line x1="52" y1="22" x2="52" y2="38" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
        <circle
          cx="52"
          cy="17"
          r="8"
          fill={lightOn ? '#FEF08A' : '#94A3B8'}
          stroke="#475569"
          strokeWidth="2"
        />
        {lightOn && <circle cx="52" cy="17" r="15" fill="#FEF08A" opacity="0.35" />}

        {/* Robot Head */}
        <rect x="24" y="36" width="56" height="40" rx="14" fill="#E2E8F0" stroke="#475569" strokeWidth="2.8" />
        {/* Visor Screen */}
        <rect x="31" y="43" width="42" height="26" rx="9" fill="#0F172A" />

        {/* Expressive LED Eyes */}
        {mood === 'sad' || mood === 'lonely' ? (
          <>
            <path d="M 38 53 Q 43 58 48 53" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 56 53 Q 61 58 66 53" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 46 65 Q 52 60 58 65" stroke="#93C5FD" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="43" cy="54" r="4.5" fill="#38BDF8" />
            <circle cx="61" cy="54" r="4.5" fill="#38BDF8" />
            <path d="M 46 63 Q 52 68 58 63" stroke="#FEF08A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* Robot Torso */}
        <rect x="22" y="80" width="60" height="44" rx="14" fill={bodyColor} stroke="#1E293B" strokeWidth="2.8" />
        {/* Heart Screen */}
        <rect x="36" y="89" width="32" height="24" rx="7" fill="#0F172A" />
        <path
          d="M 52 108 C 52 108, 43 102, 43 97 C 43 94, 45.5 92, 48 92 C 50 92, 51.5 93.5, 52 95 C 52.5 93.5, 54 92, 56 92 C 58.5 92, 61 94, 61 97 C 61 102, 52 108, 52 108 Z"
          fill={mood === 'sad' || mood === 'lonely' ? '#60A5FA' : '#FB7185'}
        />

        {/* Arms */}
        <path d="M 22 92 Q 10 100 14 112" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M 82 92 Q 94 100 90 112" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" fill="none" />

        {/* Wheels */}
        <circle cx="36" cy="128" r="10" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="36" cy="128" r="4" fill="#CBD5E1" />
        <circle cx="68" cy="128" r="10" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="68" cy="128" r="4" fill="#CBD5E1" />
      </g>
    </g>
  );
}

export function CommanderCharacter({
  role = 'stella',
  facing = 'left',
  scale = 1,
}: {
  role?: 'stella' | 'orion';
  facing?: 'left' | 'right';
  scale?: number;
}) {
  const flip = facing === 'left' ? 'translate(130, 0) scale(-1, 1)' : '';
  const uniformColor = role === 'stella' ? '#1E3A8A' : '#0F766E';
  const skinColor = role === 'stella' ? '#D99B72' : '#F2C6A0';
  const hairColor = role === 'stella' ? '#1F2937' : '#CBD5E1';

  return (
    <g transform={`scale(${scale})`}>
      <g transform={flip}>
        <ellipse cx="65" cy="190" rx="38" ry="9" fill="#0F172A" opacity="0.2" />

        {/* Boots & Legs */}
        <rect x="44" y="144" width="17" height="34" rx="6" fill="#1E293B" />
        <rect x="69" y="144" width="17" height="34" rx="6" fill="#1E293B" />
        <rect x="40" y="172" width="24" height="14" rx="6" fill="#334155" />
        <rect x="67" y="172" width="24" height="14" rx="6" fill="#334155" />

        {/* Coat / Uniform */}
        <path
          d="M 34 86 Q 65 78 96 86 L 102 152 L 28 152 Z"
          fill={uniformColor}
          stroke="#0F172A"
          strokeWidth="2.5"
        />
        {/* Golden Star Emblem */}
        <polygon
          points="77,102 80,109 87,109 81,113 83,120 77,116 71,120 73,113 67,109 74,109"
          fill="#FACC15"
        />
        {/* Collar */}
        <rect x="48" y="78" width="34" height="12" rx="6" fill="#F8FAFC" />

        {/* Arms */}
        <path d="M 34 94 Q 18 112 24 128" stroke={uniformColor} strokeWidth="14" strokeLinecap="round" fill="none" />
        <circle cx="24" cy="130" r="7" fill={skinColor} />
        <path d="M 96 94 Q 112 108 108 122" stroke={uniformColor} strokeWidth="14" strokeLinecap="round" fill="none" />
        <circle cx="108" cy="124" r="7" fill={skinColor} />

        {/* Head */}
        <circle cx="65" cy="48" r="27" fill={skinColor} stroke="#7C5A43" strokeWidth="1.5" />
        {/* Hair */}
        <path
          d="M 38 45 C 38 20, 92 20, 92 45 C 82 32, 74 30, 65 32 C 56 30, 46 33, 38 45 Z"
          fill={hairColor}
        />
        {role === 'orion' && (
          <>
            {/* Friendly round glasses for Professor Orion */}
            <circle cx="55" cy="48" r="7" fill="none" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="75" cy="48" r="7" fill="none" stroke="#1E293B" strokeWidth="2.2" />
            <line x1="62" y1="48" x2="68" y2="48" stroke="#1E293B" strokeWidth="2.2" />
          </>
        )}

        {/* Warm Smiling Face */}
        <circle cx="55" cy="48" r="3" fill="#1E293B" />
        <circle cx="75" cy="48" r="3" fill="#1E293B" />
        <path d="M 55 60 Q 65 68 75 60" stroke="#1E293B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function AlienFriendCharacter({
  kind = 'round_coral',
  mood = 'happy',
  scale = 1,
}: {
  kind?: 'round_coral' | 'tall_mint' | 'star_gold' | 'tiny_violet';
  mood?: 'happy' | 'sad';
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      {kind === 'round_coral' && (
        <g>
          <ellipse cx="52" cy="126" rx="28" ry="7" fill="#0F172A" opacity="0.2" />
          <line x1="40" y1="32" x2="34" y2="14" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="34" cy="12" r="6" fill="#FDE047" />
          <line x1="64" y1="32" x2="70" y2="14" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="70" cy="12" r="6" fill="#FDE047" />
          <circle cx="52" cy="74" r="42" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
          <circle cx="39" cy="68" r="5" fill="#1E293B" />
          <circle cx="65" cy="68" r="5" fill="#1E293B" />
          <circle cx="40.5" cy="66.5" r="1.8" fill="#FFFFFF" />
          <circle cx="66.5" cy="66.5" r="1.8" fill="#FFFFFF" />
          {mood === 'happy' ? (
            <path d="M 41 84 Q 52 95 63 84" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M 43 90 Q 52 82 61 90" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
          )}
          <ellipse cx="38" cy="118" rx="9" ry="6" fill="#E11D48" />
          <ellipse cx="66" cy="118" rx="9" ry="6" fill="#E11D48" />
        </g>
      )}

      {kind === 'tall_mint' && (
        <g>
          <ellipse cx="48" cy="166" rx="26" ry="7" fill="#0F172A" opacity="0.2" />
          <rect x="26" y="20" width="44" height="126" rx="22" fill="#34D399" stroke="#047857" strokeWidth="3" />
          <circle cx="48" cy="12" r="8" fill="#A7F3D0" stroke="#047857" strokeWidth="2" />
          <circle cx="39" cy="54" r="4.5" fill="#1E293B" />
          <circle cx="57" cy="54" r="4.5" fill="#1E293B" />
          {mood === 'happy' ? (
            <path d="M 40 70 Q 48 79 56 70" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M 40 76 Q 48 69 56 76" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          )}
          <path d="M 26 84 Q 8 76 10 56" stroke="#34D399" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M 70 84 Q 88 76 86 56" stroke="#34D399" strokeWidth="10" strokeLinecap="round" fill="none" />
          <rect x="34" y="144" width="10" height="18" rx="5" fill="#059669" />
          <rect x="52" y="144" width="10" height="18" rx="5" fill="#059669" />
        </g>
      )}

      {kind === 'star_gold' && (
        <g>
          <ellipse cx="56" cy="122" rx="26" ry="7" fill="#0F172A" opacity="0.2" />
          <polygon
            points="56,14 70,46 104,48 78,70 86,104 56,86 26,104 34,70 8,48 42,46"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="58" r="4.2" fill="#1E293B" />
          <circle cx="66" cy="58" r="4.2" fill="#1E293B" />
          {mood === 'happy' ? (
            <path d="M 48 70 Q 56 78 64 70" stroke="#1E293B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M 48 75 Q 56 69 64 75" stroke="#1E293B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          )}
        </g>
      )}

      {kind === 'tiny_violet' && (
        <g>
          <ellipse cx="42" cy="100" rx="22" ry="6" fill="#0F172A" opacity="0.2" />
          {/* Little antennae (droopy if sad, perky if happy) */}
          <path
            d={mood === 'happy' ? 'M 32 42 Q 24 22 20 18' : 'M 32 44 Q 20 42 16 52'}
            stroke="#A855F7"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={mood === 'happy' ? 20 : 16} cy={mood === 'happy' ? 18 : 52} r="5.5" fill="#FDE047" />
          <path
            d={mood === 'happy' ? 'M 52 42 Q 60 22 64 18' : 'M 52 44 Q 64 42 68 52'}
            stroke="#A855F7"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={mood === 'happy' ? 64 : 68} cy={mood === 'happy' ? 18 : 52} r="5.5" fill="#FDE047" />
          <ellipse cx="42" cy="68" rx="28" ry="26" fill="#C084FC" stroke="#7E22CE" strokeWidth="2.8" />
          <circle cx="33" cy="64" r="4.2" fill="#1E293B" />
          <circle cx="51" cy="64" r="4.2" fill="#1E293B" />
          <circle cx="34.2" cy="62.6" r="1.5" fill="#FFFFFF" />
          <circle cx="52.2" cy="62.6" r="1.5" fill="#FFFFFF" />
          {mood === 'happy' ? (
            <path d="M 35 76 Q 42 84 49 76" stroke="#1E293B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M 36 80 Q 42 74 48 80" stroke="#1E293B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          )}
          <ellipse cx="32" cy="95" rx="7" ry="4.5" fill="#7E22CE" />
          <ellipse cx="52" cy="95" rx="7" ry="4.5" fill="#7E22CE" />
        </g>
      )}
    </g>
  );
}

export function EmotionCompass({ activeColor = '#FACC15', scale = 1 }: { activeColor?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <circle cx="48" cy="48" r="42" fill="#FFFDF9" stroke="#334155" strokeWidth="5" />
      {/* 5 Emotion Color Wedges */}
      <circle cx="48" cy="20" r="9" fill="#FACC15" />
      <circle cx="74" cy="38" r="9" fill="#38BDF8" />
      <circle cx="64" cy="68" r="9" fill="#10B981" />
      <circle cx="32" cy="68" r="9" fill="#EF4444" />
      <circle cx="22" cy="38" r="9" fill="#3B82F6" />
      {/* Center Needle */}
      <circle cx="48" cy="48" r="14" fill={activeColor} stroke="#1E293B" strokeWidth="2.5" />
      <polygon points="48,26 53,48 43,48" fill="#1E293B" />
    </g>
  );
}

export function WordStar({ label, scale = 1 }: { label?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon
        points="42,4 53,28 80,30 60,48 66,74 42,60 18,74 24,48 4,30 31,28"
        fill="#FEF08A"
        stroke="#D97706"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {label && (
        <text
          x="42"
          y="46"
          textAnchor="middle"
          fill="#92400E"
          fontSize="13"
          fontWeight="800"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function WordMeteorite({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon
        points="18,16 44,6 68,20 74,48 52,66 22,62 8,38"
        fill="#64748B"
        stroke="#334155"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="30" r="6" fill="#475569" />
      <circle cx="52" cy="44" r="8" fill="#475569" />
      <circle cx="48" cy="22" r="4" fill="#475569" />
    </g>
  );
}

export function NonShield({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M 48 6 L 86 20 L 82 62 C 80 82, 64 96, 48 104 C 32 96, 16 82, 14 62 L 10 20 Z"
        fill="#EF4444"
        stroke="#FEF08A"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <text
        x="48"
        y="62"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="800"
        fontFamily="Bricolage Grotesque, sans-serif"
      >
        NON !
      </text>
    </g>
  );
}

export function SpaceRocket({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M 38 112 L 20 132 L 38 128 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
      <path d="M 82 112 L 100 132 L 82 128 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
      <path
        d="M 60 12 C 80 34, 86 72, 82 124 L 38 124 C 34 72, 40 34, 60 12 Z"
        fill="#F8FAFC"
        stroke="#334155"
        strokeWidth="3"
      />
      <path d="M 46 38 Q 60 28 74 38 L 60 12 Z" fill="#EF4444" />
      <circle cx="60" cy="68" r="15" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="3.5" />
      <circle cx="56" cy="64" r="4" fill="#FFFFFF" opacity="0.7" />
      {/* Flame */}
      <path d="M 46 126 Q 60 154 74 126 Z" fill="#F59E0B" />
      <path d="M 52 126 Q 60 144 68 126 Z" fill="#FEF08A" />
    </g>
  );
}

export function KindnessLantern({ lit = true, scale = 1 }: { lit?: boolean; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {lit && <circle cx="32" cy="42" r="34" fill="#FEF08A" opacity="0.32" />}
      <path d="M 22 14 Q 32 2 42 14" stroke="#475569" strokeWidth="3.5" fill="none" />
      <rect x="16" y="16" width="32" height="44" rx="10" fill={lit ? '#FEF08A' : '#94A3B8'} stroke="#475569" strokeWidth="3" />
      <rect x="12" y="14" width="40" height="8" rx="4" fill="#334155" />
      <rect x="12" y="56" width="40" height="8" rx="4" fill="#334155" />
    </g>
  );
}

export function CrystalGem({ color = '#FACC15', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon
        points="24,4 44,24 34,54 14,54 4,24"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <polygon points="24,4 32,24 24,54 16,24" fill="#FFFFFF" opacity="0.35" />
    </g>
  );
}

export function BaseRulesBoard({ rulesChecked = 4, scale = 1 }: { rulesChecked?: number; scale?: number }) {
  const labels = ['Gestes doux', 'S’écouter', 'Ranger', 'S’entraider'];
  return (
    <g transform={`scale(${scale})`}>
      <rect x="0" y="0" width="184" height="144" rx="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="4" />
      <text
        x="92"
        y="28"
        textAnchor="middle"
        fill="#FEF08A"
        fontSize="15"
        fontWeight="800"
        fontFamily="Bricolage Grotesque, sans-serif"
      >
        RÈGLES DE LA BASE
      </text>
      {labels.map((label, idx) => {
        const active = idx < rulesChecked;
        return (
          <g key={label} transform={`translate(18, ${42 + idx * 24})`}>
            <circle cx="8" cy="8" r="7" fill={active ? '#22C55E' : '#475569'} />
            <text
              x="24"
              y="13"
              fill={active ? '#FFFFFF' : '#94A3B8'}
              fontSize="13"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function LunarRover({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <rect x="18" y="34" width="112" height="36" rx="12" fill="#F8FAFC" stroke="#334155" strokeWidth="3" />
      <path d="M 38 34 L 54 14 L 104 14 L 118 34 Z" fill="#BAE6FD" stroke="#334155" strokeWidth="3" />
      <rect x="26" y="44" width="96" height="10" rx="4" fill="#EA580C" />
      <circle cx="38" cy="74" r="14" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="38" cy="74" r="5" fill="#FACC15" />
      <circle cx="110" cy="74" r="14" fill="#334155" stroke="#0F172A" strokeWidth="3" />
      <circle cx="110" cy="74" r="5" fill="#FACC15" />
    </g>
  );
}
