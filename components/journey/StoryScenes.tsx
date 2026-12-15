import styles from './CareerStorybook.module.css';

export type StorySceneId = 'army' | 'discharge42' | 'projects42' | 'seame' | 'cloudcops' | 'dkv';

export interface StoryChapter {
  id: StorySceneId;
  chapterNo: string;
  shortLabel: string;
  yearLabel: string;
  yearsSequence: string[];
  calendarLocation: string;
  location: string;
  title: string;
  caption: string;
  nightCaption?: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'army',
    chapterNo: '01',
    shortLabel: '2017-22',
    yearLabel: '2017',
    yearsSequence: ['2017', '2018', '2019', '2020', '2021', '2022'],
    calendarLocation: 'Chungcheong',
    location: 'Chungcheong, KR',
    title: 'ROK Army Aviation · UH-60P Mechanic → IT & KNOU',
    caption: 'Enlisted as a UH-60P helicopter mechanic, then moved into battalion IT & security.',
    nightCaption: "By night, earning a B.Sc. in Computer Science at KNOU after duty.",
  },
  {
    id: 'discharge42',
    chapterNo: '02',
    shortLabel: '2022',
    yearLabel: '2022',
    yearsSequence: ['2022'],
    calendarLocation: 'Seoul, KR',
    location: 'Discharge → 42 Seoul',
    title: 'Military Discharge → 42 Seoul Student Council President',
    caption: 'Discharged in August 2022, joined École 42 Seoul, and was elected Student Council President representing 1,200 students.',
  },
  {
    id: 'projects42',
    chapterNo: '03',
    shortLabel: '2022-24',
    yearLabel: '2023',
    yearsSequence: ['2022', '2023', '2024'],
    calendarLocation: '42 Seoul',
    location: 'Seoul, KR',
    title: 'École 42 Projects · Systems, Graphics & DevOps',
    caption: 'Built minishell, Philosophers, cub3D, ft_irc, ft_transcendence, and Inception-of-Things (K3s + GitOps), sparking the jump to DevOps.',
  },
  {
    id: 'seame',
    chapterNo: '04',
    shortLabel: '2024',
    yearLabel: '2024',
    yearsSequence: ['2024'],
    calendarLocation: 'Wolfsburg',
    location: 'Seoul → Wolfsburg, DE',
    title: 'Moved to Germany · Volkswagen SEA:ME',
    caption: 'Flew to Germany after finishing 42 projects and built ARM64 automotive CI/CD at Volkswagen SEA:ME (2 days → 1h).',
  },
  {
    id: 'cloudcops',
    chapterNo: '05',
    shortLabel: '2025-26',
    yearLabel: '2025',
    yearsSequence: ['2025', '2026'],
    calendarLocation: 'Bielefeld',
    location: 'Bielefeld, DE',
    title: 'CloudCops GmbH · Kubernetes & DevSecOps',
    caption: 'At CloudCops, built Kubernetes & Terraform platforms across clients (Raiffeisenbank, Hasenkamp, VW), cutting K8s spend 82% and CVEs 98%.',
  },
  {
    id: 'dkv',
    chapterNo: '06',
    shortLabel: '2026-28',
    yearLabel: '2026',
    yearsSequence: ['2026', '2027', '2028'],
    calendarLocation: 'Düsseldorf',
    location: 'Düsseldorf · Birmingham',
    title: 'DKV Mobility (Toll Team) & Aston Univ. M.Sc.',
    caption: "Sole DevOps Engineer on DKV Mobility's Toll team (50+ EU countries, 430k+ B2B fleets, ~€20B volume) while pursuing an M.Sc. in Cybersecurity at Aston Univ.",
  },
];

const INK = '#141824';
const NIGHT_INK = '#e2e8f0';
const SUN_RED = '#d93838';
const MOON_YELLOW = '#eab308';
const MOON_GLOW = '#fde047';
const VW_BLUE = '#1d4ed8';
const SEAME_MINT = '#059669';
const CLOUDCOPS_BLUE = '#3b5399';
const DKV_ORANGE = '#ef8a00';
const DKV_BLUE = '#00447c';
const ASTON_PURPLE = '#6d28d9';
const SAKURA_PINK = '#ec4899';
const SAKURA_SOFT = 'rgba(244, 114, 182, 0.34)';
const UNIFORM_OLIVE = 'rgba(42, 68, 52, 0.22)';
const CAMO_BASE = 'rgba(74, 102, 64, 0.28)';
const CAMO_DARK = '#364d32';
const CAMO_BROWN = '#6b533b';
const DE_GOLD = '#f5b800';
const SKY_CLOUD = '#38bdf8';
const SKY_CLOUD_FILL = 'rgba(125, 211, 252, 0.28)';
const TF_PURPLE = '#7c3aed';

interface SceneProps {
  boilFilterId: string;
  isNight?: boolean;
}

export function SketchFilterDefs() {
  return (
    <defs>
      {[1, 2, 3].map((seed, idx) => (
        <filter key={seed} id={`career-boil-${idx}`} x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.023"
            numOctaves={2}
            seed={seed * 17}
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={1.55} />
        </filter>
      ))}
      <radialGradient id="moon-glow-grad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fde047" stopOpacity="0.32" />
        <stop offset="60%" stopColor="#fde047" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/* ============================================================================
   SCENE 01: 2017-2022 ROK ARMY AVIATION (UH-60P + RED SUN DAY / DARK NIGHT CS)
   ============================================================================ */
export function ArmyAviationScene({ boilFilterId, isNight = false }: SceneProps) {
  const line = isNight ? NIGHT_INK : INK;
  const fillBg = isNight ? '#1b2640' : '#ffffff';
  const glassFill = isNight ? '#263556' : '#f4f6fb';

  return (
    <g filter={`url(#${boilFilterId})`} strokeLinecap="round" strokeLinejoin="round">
      {/* Ground tarmac horizon line */}
      <path d="M 42 336 Q 260 331, 470 337 T 878 333" stroke={line} strokeWidth={2.2} fill="none" />

      {/* Subtle tarmac shadow scribble under UH-60P */}
      <path
        d="M 148 342 Q 335 339 518 342 M 188 348 Q 345 346 476 348"
        stroke={line}
        strokeWidth={1.3}
        opacity={isNight ? 0.16 : 0.22}
        fill="none"
      />

      {/* DAY PHASE: Goofy child-drawn RED SUN + fluffy SKY-BLUE DAYTIME CLOUDS (zero stars!) */}
      {!isNight && (
        <g>
          {/* Fluffy sky-blue daytime clouds drifting cleanly across the upper sky */}
          <g className={styles.bubbleB}>
            <path
              d="M 248 102 C 236 102, 232 88, 244 82 C 248 68, 270 64, 282 74 C 294 64, 318 68, 322 82 C 334 84, 336 102, 320 102 Z"
              stroke={SKY_CLOUD}
              strokeWidth={1.9}
              fill={SKY_CLOUD_FILL}
            />
          </g>
          <g className={styles.bubbleA}>
            <path
              d="M 432 84 C 420 84, 416 70, 428 64 C 434 50, 456 46, 470 58 C 484 48, 510 52, 514 68 C 526 70, 526 84, 512 84 Z"
              stroke={SKY_CLOUD}
              strokeWidth={1.9}
              fill={SKY_CLOUD_FILL}
            />
          </g>
          <g className={styles.bubbleB}>
            <path
              d="M 638 98 C 628 98, 626 86, 636 82 C 640 70, 660 68, 670 76 C 682 70, 700 74, 702 86 C 712 88, 712 98, 700 98 Z"
              stroke={SKY_CLOUD}
              strokeWidth={1.8}
              fill={SKY_CLOUD_FILL}
            />
          </g>

          <g className={styles.sunAnim}>
            <path
              d="M 116 86 C 134 72, 156 78, 158 98 C 160 116, 138 128, 118 118 C 104 110, 106 92, 116 86 Z"
              fill="rgba(217, 56, 56, 0.22)"
              stroke={SUN_RED}
              strokeWidth={2.8}
            />
            <g stroke={SUN_RED} strokeWidth={2.5} fill="none">
              <path d="M 132 66 L 130 46" />
              <path d="M 153 72 L 168 57" />
              <path d="M 164 96 L 185 93" />
              <path d="M 157 118 L 173 132" />
              <path d="M 133 128 L 136 146" />
              <path d="M 110 120 L 95 133" />
              <path d="M 100 99 L 81 101" />
              <path d="M 108 76 L 94 62" />
            </g>
            <circle cx="125" cy="95" r="1.9" fill={SUN_RED} stroke="none" />
            <circle cx="141" cy="94" r="1.9" fill={SUN_RED} stroke="none" />
            <path d="M 126 105 Q 134 112 142 104" stroke={SUN_RED} strokeWidth={1.8} fill="none" />
          </g>
        </g>
      )}

      {/* NIGHT PHASE: Deep midnight sky + glowing YELLOW CRESCENT MOON + BRIGHT STARS */}
      {isNight && (
        <g>
          {/* Soft radial moonlight aura behind the crescent moon */}
          <circle cx="150" cy="100" r="64" fill="url(#moon-glow-grad)" stroke="none" />
          {/* Delicate sketchy night clouds */}
          <path
            d="M 278 96 Q 294 82 314 90 Q 332 78 352 92 Q 368 88 376 100"
            stroke={NIGHT_INK}
            strokeWidth={1.4}
            opacity={0.32}
            fill="none"
          />
          <path
            d="M 556 88 Q 574 74 596 84 Q 614 74 632 88"
            stroke={NIGHT_INK}
            strokeWidth={1.4}
            opacity={0.32}
            fill="none"
          />
          <g className={styles.moonAnim}>
            <path
              d="M 154 68 C 126 72, 114 100, 130 122 C 143 138, 168 138, 181 123 C 162 126, 146 113, 146 95 C 146 83, 149 74, 154 68 Z"
              fill="rgba(253, 224, 71, 0.72)"
              stroke={MOON_GLOW}
              strokeWidth={2.7}
            />
          </g>
          <g stroke={MOON_GLOW} strokeWidth={2.2} fill="none">
            <path className={styles.starA} d="M 232 62 L 232 78 M 224 70 L 240 70 M 227 65 L 237 75 M 237 65 L 227 75" />
            <path className={styles.starB} d="M 398 54 L 398 68 M 391 61 L 405 61" />
            <path className={styles.starA} d="M 498 66 L 498 82 M 490 74 L 506 74 M 493 69 L 503 79" />
            <path className={styles.starB} d="M 678 58 L 678 72 M 671 65 L 685 65" />
            <path className={styles.starA} d="M 744 92 L 744 106 M 737 99 L 751 99" />
            <circle cx="290" cy="52" r="2" fill={MOON_GLOW} stroke="none" />
            <circle cx="448" cy="48" r="1.8" fill={MOON_GLOW} stroke="none" />
            <circle cx="614" cy="54" r="2" fill={MOON_GLOW} stroke="none" />
          </g>
        </g>
      )}

      {/* UH-60P BLACK HAWK HELICOPTER: Authentic tail-dragger stance so BOTH front & tail wheels sit firmly on tarmac! */}
      <g className={!isNight ? styles.heliIdle : undefined} opacity={isNight ? 0.56 : 1}>
        <g transform="rotate(6.2 212 318)">
          <path d="M 284 185 L 284 164 M 274 166 L 294 166" stroke={line} strokeWidth={2.6} fill="none" />
          <g className={!isNight ? styles.rotorAnim : undefined}>
            <path d="M 118 162 Q 284 156 452 163" stroke={line} strokeWidth={2.7} fill="none" />
            <path
              d="M 148 168 Q 284 163 422 169"
              stroke={line}
              strokeWidth={1.5}
              strokeDasharray="12 8"
              data-dash="12 8"
              fill="none"
            />
          </g>

          <path
            d="M 228 206 C 236 188, 255 184, 316 184 C 338 184, 349 194, 354 206"
            stroke={line}
            strokeWidth={2.2}
            fill={fillBg}
          />
          <path d="M 326 192 L 344 192 L 346 200 L 326 200 Z" stroke={line} strokeWidth={1.6} fill="none" />

          <path
            d="M 142 260
               C 142 246, 158 236, 178 232
               L 206 207
               L 354 207
               L 378 228
               L 504 226
               L 530 176
               L 550 176
               L 538 242
               L 494 252
               L 360 264
               L 338 274
               L 172 276
               C 150 276, 142 269, 142 260 Z"
            stroke={line}
            strokeWidth={2.6}
            fill={fillBg}
          />

          <path d="M 180 233 L 208 212 L 228 212 L 225 236 L 180 236 Z" stroke={line} strokeWidth={2} fill={glassFill} />
          <path d="M 236 216 L 254 216 L 254 236 L 236 236 Z" stroke={line} strokeWidth={1.8} fill={glassFill} />

          <path d="M 264 218 L 326 218 L 324 268 L 264 268 Z" stroke={line} strokeWidth={2} fill="none" />
          <path d="M 274 225 L 312 225 L 311 245 L 274 245 Z" stroke={line} strokeWidth={1.7} fill={glassFill} />

          <path d="M 516 238 L 552 243" stroke={line} strokeWidth={2.3} fill="none" />
          <g className={!isNight ? styles.tailRotorAnim : undefined}>
            <path d="M 534 176 L 558 198 M 558 176 L 534 198" stroke={line} strokeWidth={2.2} fill="none" />
            <circle cx="546" cy="187" r="3.5" fill={line} stroke="none" />
          </g>

          <path d="M 218 275 L 204 316 M 242 275 L 206 314" stroke={line} strokeWidth={2.4} fill="none" />
          <circle cx="204" cy="318" r="13" stroke={line} strokeWidth={2.6} fill={fillBg} />
          <circle cx="204" cy="318" r="4.5" stroke={line} strokeWidth={1.6} fill="none" />

          <path d="M 500 250 L 496 293" stroke={line} strokeWidth={2.2} fill="none" />
          <circle cx="496" cy="297" r="6.5" stroke={line} strokeWidth={2.2} fill={fillBg} />

          <text x="408" y="246" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={line}>
            UH-60P
          </text>
        </g>

        {isNight && (
          <g className={styles.bubbleA}>
            <text x="368" y="142" fontFamily="var(--font-hand), cursive" fontSize="18" fontWeight="700" fill={MOON_GLOW}>
              zZz
            </text>
          </g>
        )}
      </g>

      {/* RIGHT SIDE: DAY = UH-60P Mechanic -> Battalion IT Server Rack | NIGHT = Dark Desk + Glowing Laptop Screen + Lamp */}
      {!isNight ? (
        <g>
          {/* Little red mechanic toolbox on the tarmac next to the UH-60P */}
          <path d="M 538 314 L 580 313 L 582 334 L 536 335 Z" stroke={INK} strokeWidth={2} fill="rgba(217, 56, 56, 0.22)" />
          <path d="M 551 313 L 551 306 L 567 306 L 567 313" stroke={INK} strokeWidth={1.8} fill="none" />
          <path d="M 537 322 L 581 321" stroke={INK} strokeWidth={1.5} />

          {/* Playful curved career-pivot arrow: Mechanic -> IT */}
          <path d="M 548 168 Q 624 146 704 166" stroke={SUN_RED} strokeWidth={2.1} strokeDasharray="5 5" data-dash="5 5" fill="none" />
          <path d="M 694 159 L 706 167 L 693 172" stroke={SUN_RED} strokeWidth={2.1} fill="none" />
          <text x="626" y="150" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={SUN_RED}>
            Mechanic → IT!
          </text>

          {/* Battalion IT Server Rack */}
          <path d="M 738 198 L 818 196 L 822 334 L 734 335 Z" stroke={INK} strokeWidth={2.4} fill="#ffffff" />
          <path d="M 746 220 L 810 219 M 746 248 L 810 247 M 746 276 L 810 275 M 746 304 L 810 303" stroke={INK} strokeWidth={1.7} />
          <circle cx="755" cy="233" r="2.4" fill={SEAME_MINT} stroke="none" />
          <circle cx="766" cy="233" r="2.4" fill={SUN_RED} stroke="none" />
          <path d="M 778 233 L 804 233 M 778 261 L 804 261 M 778 289 L 804 289" stroke={INK} strokeWidth={1.6} />
          <circle cx="755" cy="261" r="2.4" fill={VW_BLUE} stroke="none" />
          <circle cx="755" cy="289" r="2.4" fill={INK} stroke="none" />
          <path d="M 800 183 C 800 175, 812 175, 812 183" stroke={INK} strokeWidth={1.8} fill="none" />
          <path d="M 796 183 L 816 183 L 816 196 L 796 196 Z" stroke={INK} strokeWidth={1.8} fill="rgba(234, 179, 8, 0.25)" />
          <text x="736" y="186" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={INK}>
            IT &amp; ERP
          </text>

          {/* Awkward Paper-doll Sejoon in ROK Army Digital Camo Combat Uniform (전투복 + 전투모) */}
          <g>
            <g className={styles.dollHead}>
              <circle cx="654" cy="226" r="18" stroke={INK} strokeWidth={2.4} fill="#ffffff" />
              {/* Flat-topped ROK Army Patrol Cap (각진 전투모!) */}
              <path d="M 636 216 L 638 202 L 670 202 L 672 216 Z" stroke={INK} strokeWidth={2} fill={CAMO_BASE} />
              <path d="M 643 207 L 650 207 L 650 212 L 643 212 Z" fill={CAMO_DARK} stroke="none" />
              <path d="M 657 205 L 664 205 L 664 210 L 657 210 Z" fill={CAMO_BROWN} stroke="none" />
              {/* Stiff patrol cap visor brim */}
              <path d="M 635 216 L 681 215 L 679 220 L 636 220 Z" stroke={INK} strokeWidth={1.9} fill={CAMO_DARK} />
              <circle cx="649" cy="227" r="1.8" fill={INK} stroke="none" />
              <circle cx="661" cy="226" r="1.8" fill={INK} stroke="none" />
              <path d="M 650 235 Q 656 239 662 235" stroke={INK} strokeWidth={1.7} fill="none" />
            </g>
            {/* ROK Army Digital Camo Combat Jacket (전투복) */}
            <path d="M 638 246 L 670 245 L 674 297 L 634 298 Z" stroke={INK} strokeWidth={2.3} fill={CAMO_BASE} />
            {/* Blocky digital camo patches + name tag */}
            <path d="M 642 256 L 651 256 L 651 264 L 642 264 Z M 658 272 L 668 272 L 668 280 L 658 280 Z M 640 282 L 649 282 L 649 290 L 640 290 Z" fill={CAMO_DARK} opacity={0.55} stroke="none" />
            <path d="M 656 254 L 666 254 L 666 261 L 656 261 Z M 646 270 L 654 270 L 654 277 L 646 277 Z" fill={CAMO_BROWN} opacity={0.48} stroke="none" />
            <path d="M 654 246 L 654 297" stroke={INK} strokeWidth={1.3} strokeDasharray="4 4" data-dash="4 4" />
            <circle cx="639" cy="254" r="2.5" fill={INK} stroke="none" />
            <circle cx="669" cy="254" r="2.5" fill={INK} stroke="none" />
            <path d="M 638 254 L 614 270 L 598 262" stroke={INK} strokeWidth={2.4} fill="none" />
            <path d="M 598 262 L 582 254 M 584 248 C 575 247, 573 257, 581 261" stroke={INK} strokeWidth={2.5} fill="none" />
            <g className={styles.dollType}>
              <path d="M 669 254 L 705 250 L 728 246" stroke={INK} strokeWidth={2.3} fill="none" />
            </g>
            {/* Combat boots & legs */}
            <path d="M 644 298 L 640 335 M 664 298 L 668 335" stroke={INK} strokeWidth={2.7} fill="none" />
            <path d="M 633 335 L 647 335 M 661 335 L 677 335" stroke={INK} strokeWidth={3} />
          </g>
        </g>
      ) : (
        <g>
          {/* Warm glowing yellow desk lamp cone */}
          <path d="M 800 206 L 674 286 L 832 286 Z" fill="rgba(253, 224, 71, 0.16)" stroke="none" />
          {/* Cool cyan-blue laptop screen light shining right onto Sejoon's face & hands! */}
          <path d="M 726 254 L 664 220 L 660 278 L 718 284 Z" fill="rgba(125, 211, 252, 0.28)" stroke="none" />

          {/* Desk lamp */}
          <path d="M 820 284 L 824 220 L 800 202" stroke={NIGHT_INK} strokeWidth={2.3} fill="none" />
          <path d="M 788 204 L 810 194 L 814 210 Z" stroke={NIGHT_INK} strokeWidth={2.1} fill={MOON_GLOW} />

          {/* Study desk */}
          <path d="M 656 286 L 844 284 M 674 286 L 670 336 M 826 285 L 830 336" stroke={NIGHT_INK} strokeWidth={2.5} fill="none" />
          {/* Open glowing laptop */}
          <path d="M 718 284 L 758 284 L 766 254 L 726 254 Z" stroke={NIGHT_INK} strokeWidth={2.2} fill="rgba(186, 230, 253, 0.85)" />
          <path d="M 702 284 L 758 284" stroke={NIGHT_INK} strokeWidth={2.8} />
          {/* Coffee mug + wavy steam */}
          <path d="M 776 269 L 792 269 L 791 284 L 777 284 Z" stroke={NIGHT_INK} strokeWidth={1.8} fill={fillBg} />
          <path d="M 792 272 C 797 272, 797 281, 791 281" stroke={NIGHT_INK} strokeWidth={1.6} fill="none" />
          <path
            className={styles.bubbleB}
            d="M 781 264 C 778 258, 785 254, 781 247 M 788 263 C 785 257, 792 253, 788 246"
            stroke={NIGHT_INK}
            strokeWidth={1.4}
            fill="none"
          />
          {/* CS textbooks under desk */}
          <path d="M 724 322 L 774 322 L 774 334 L 724 334 Z M 730 311 L 768 311 L 768 322 L 730 322 Z" stroke={NIGHT_INK} strokeWidth={1.7} fill={fillBg} />

          {/* Paper-doll Sejoon hunched at desk in ROK Army Combat Uniform + Patrol Cap (전투복 + 전투모) */}
          <g>
            <path d="M 618 266 L 622 306 L 656 306 M 624 306 L 620 336 M 652 306 L 654 336" stroke={NIGHT_INK} strokeWidth={2.1} fill="none" />
            {/* Camo combat uniform torso */}
            <path d="M 632 256 L 664 260 L 656 303 L 626 301 Z" stroke={NIGHT_INK} strokeWidth={2.3} fill="rgba(74, 102, 64, 0.55)" />
            <path d="M 636 266 L 644 267 L 643 275 L 635 274 Z M 647 282 L 655 283 L 654 291 L 646 290 Z" fill="rgba(30, 48, 28, 0.72)" stroke="none" />
            <path d="M 652 302 L 678 306 L 680 336" stroke={NIGHT_INK} strokeWidth={2.4} fill="none" />
            <g className={styles.dollHead}>
              <circle cx="658" cy="237" r="17" stroke={NIGHT_INK} strokeWidth={2.4} fill="rgba(224, 242, 254, 0.22)" />
              {/* Flat-topped patrol cap (전투모) worn slightly tilted at night */}
              <path d="M 641 226 L 644 214 L 672 215 L 673 227 Z" stroke={NIGHT_INK} strokeWidth={1.9} fill="rgba(74, 102, 64, 0.65)" />
              <path d="M 641 226 L 682 227 L 679 231 L 641 230 Z" stroke={NIGHT_INK} strokeWidth={1.8} fill="#2c3e2b" />
              <circle cx="665" cy="237" r="1.9" fill={NIGHT_INK} stroke="none" />
              <path d="M 662 246 Q 667 248 670 245" stroke={NIGHT_INK} strokeWidth={1.6} fill="none" />
            </g>
            <g className={styles.dollType}>
              <circle cx="656" cy="268" r="2.4" fill={NIGHT_INK} stroke="none" />
              <path d="M 656 268 L 688 276 L 712 280" stroke={NIGHT_INK} strokeWidth={2.3} fill="none" />
            </g>
          </g>

          {/* Floating glowing KNOU B.Sc. Computer Science details: mini cap + open B.Sc. certificate! */}
          <g className={styles.bubbleB}>
            {/* Mini glowing graduation cap */}
            <path d="M 556 174 L 584 162 L 612 174 L 584 185 Z" stroke={MOON_GLOW} strokeWidth={1.9} fill="rgba(253, 224, 71, 0.24)" />
            <path d="M 567 179 L 568 190 Q 584 196 600 190 L 601 179" stroke={MOON_GLOW} strokeWidth={1.7} fill="none" />
            <path d="M 610 175 L 614 190" stroke={MOON_GLOW} strokeWidth={1.8} />
            {/* Mini open KNOU B.Sc. Diploma card */}
            <g transform="rotate(5 654 176)">
              <path d="M 624 158 L 684 157 L 685 194 L 623 195 Z" stroke={NIGHT_INK} strokeWidth={1.6} fill="rgba(255, 255, 255, 0.1)" />
              <text x="654" y="173" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="11.5" fontWeight="700" fill={MOON_GLOW}>
                KNOU
              </text>
              <text x="654" y="186" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                B.Sc. CS
              </text>
            </g>
          </g>
          <g className={styles.bubbleA} fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="700" fill="#7dd3fc">
            <text x="702" y="216">{'{ C / OS }'}</text>
            <text x="722" y="190">010110</text>
          </g>
        </g>
      )}
    </g>
  );
}

/* ============================================================================
   SCENE 02: 2022 DISCHARGE (ROK ARMY UNIFORM) -> 42 SEOUL STUDENT COUNCIL PRESIDENT
   ============================================================================ */
export function DischargeAnd42Scene({ boilFilterId }: SceneProps) {
  const crowdCoords = [
    [608, 290], [642, 296], [676, 288], [710, 297], [744, 289], [778, 296], [812, 288], [846, 295],
    [624, 328], [658, 332], [692, 326], [726, 333], [760, 327], [794, 332], [828, 327],
  ];

  return (
    <g filter={`url(#${boilFilterId})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M 42 350 Q 440 344 878 350" stroke={INK} strokeWidth={2.2} fill="none" />

      {/* ===== LEFT HALF: AUG 2022 DISCHARGE IN ROK ARMY AVIATION DRESS UNIFORM ===== */}
      {/* Mini detailed farewell UH-60P */}
      <g transform="translate(52, 42) scale(0.36)" opacity={0.85}>
        <path d="M 188 52 L 188 32 M 176 34 L 200 34" stroke={INK} strokeWidth={3.6} fill="none" />
        <g className={styles.rotorAnim}>
          <path d="M 48 30 Q 188 22 328 31" stroke={INK} strokeWidth={3.6} fill="none" />
          <path d="M 78 37 Q 188 32 298 38" stroke={INK} strokeWidth={2.2} strokeDasharray="14 10" data-dash="14 10" fill="none" />
        </g>
        <path d="M 136 72 C 144 54, 166 50, 224 50 C 244 50, 254 60, 258 72" stroke={INK} strokeWidth={3.2} fill="#ffffff" />
        <path
          d="M 54 124 C 54 110, 72 100, 92 96 L 118 72 L 258 72 L 284 94 L 398 92 L 424 46 L 444 46 L 432 108 L 390 116 L 264 128 L 244 138 L 84 140 C 62 140, 54 133, 54 124 Z"
          stroke={INK}
          strokeWidth={3.8}
          fill="#ffffff"
        />
        <path d="M 94 96 L 120 77 L 140 77 L 138 99 L 94 99 Z" stroke={INK} strokeWidth={2.8} fill="#f4f6fb" />
        <path d="M 176 84 L 228 84 L 226 112 L 176 112 Z" stroke={INK} strokeWidth={2.6} fill="#f4f6fb" />
        <g className={styles.tailRotorAnim}>
          <path d="M 426 48 L 448 68 M 448 48 L 426 68" stroke={INK} strokeWidth={3.2} />
        </g>
        <path d="M 128 139 L 118 164 M 394 116 L 396 138" stroke={INK} strokeWidth={3.2} />
        <circle cx="116" cy="168" r="10" stroke={INK} strokeWidth={3.2} fill="#ffffff" />
        <circle cx="396" cy="142" r="6" stroke={INK} strokeWidth={3} fill="#ffffff" />
      </g>

      {/* Compact barracks gate (kept cleanly clear of the bouquet!) */}
      <g opacity={0.78}>
        <path d="M 38 348 L 38 226 L 58 226 L 58 348" stroke={INK} strokeWidth={1.9} fill="#ffffff" />
        <path d="M 124 348 L 124 226 L 144 226 L 144 348" stroke={INK} strokeWidth={1.9} fill="#ffffff" />
        <path d="M 32 226 L 150 224 L 150 204 L 32 206 Z" stroke={INK} strokeWidth={1.9} fill="#ffffff" />
        <text x="91" y="219" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="11.5" fontWeight="700" fill={INK}>
          ROK ARMY · 5 YRS
        </text>
        <path d="M 58 256 L 84 248 L 84 328 L 58 336" stroke={INK} strokeWidth={1.5} fill="none" />
        <path d="M 124 256 L 100 248 L 100 328 L 124 336" stroke={INK} strokeWidth={1.5} fill="none" />
      </g>

      {/* Awkward Paper-Doll Sejoon in ROK Army Aviation Dress Uniform + Bouquet */}
      <g transform="translate(-108, 12) scale(0.95)">
        <path
          d="M 332 104 Q 388 82 442 106 L 474 198 L 444 344 L 330 344 L 292 222 Z"
          stroke={INK}
          strokeWidth={1.15}
          strokeDasharray="4 6"
          data-dash="4 6"
          opacity={0.25}
          fill="none"
        />
        <path d="M 368 278 L 362 340 M 406 278 L 414 340" stroke={INK} strokeWidth={3.2} fill="none" />
        <path d="M 344 341 Q 356 334 370 341 Z M 406 341 Q 420 334 432 341 Z" stroke={INK} strokeWidth={2.4} fill={INK} />
        <path d="M 354 182 L 420 181 L 428 279 L 346 280 Z" stroke={INK} strokeWidth={2.6} fill={UNIFORM_OLIVE} />
        {/* Epaulettes */}
        <path d="M 353 182 L 372 182 L 370 189 L 352 189 Z M 402 182 L 421 181 L 422 188 L 404 189 Z" stroke={INK} strokeWidth={1.6} fill="rgba(234, 179, 8, 0.35)" />
        {/* Shirt V-neck, tie, buttons */}
        <path d="M 374 182 L 387 210 L 400 182 Z" stroke={INK} strokeWidth={1.8} fill="#ffffff" />
        <path d="M 387 188 L 384 205 L 387 210 L 390 205 Z" stroke={INK} strokeWidth={1.5} fill={INK} />
        <circle cx="387" cy="218" r="2" fill={MOON_YELLOW} stroke={INK} strokeWidth="0.9" />
        <circle cx="387" cy="229" r="2" fill={MOON_YELLOW} stroke={INK} strokeWidth="0.9" />
        <circle cx="387" cy="239" r="2" fill={MOON_YELLOW} stroke={INK} strokeWidth="0.9" />
        {/* Aviation Wings badge + ribbon bar */}
        <path d="M 395 203 Q 405 198 415 203 Q 405 207 395 203 Z" stroke={INK} strokeWidth={1.4} fill="rgba(234, 179, 8, 0.55)" />
        <path d="M 395 210 L 415 210 L 415 217 L 395 217 Z" stroke={INK} strokeWidth={1.4} fill="rgba(217, 56, 56, 0.35)" />
        <path d="M 402 210 L 402 217 M 409 210 L 409 217" stroke={VW_BLUE} strokeWidth={1.6} />
        <path d="M 348 248 L 426 248" stroke={INK} strokeWidth={2.6} />
        <rect x="381" y="243" width="12" height="10" stroke={INK} strokeWidth={1.8} fill="rgba(234, 179, 8, 0.45)" />

        {/* Left arm holding flower bouquet */}
        <g className={styles.dollBouquet}>
          <circle cx="358" cy="196" r="3" fill={INK} stroke="none" />
          <path d="M 358 196 L 328 228 L 314 238" stroke={INK} strokeWidth={2.8} fill="none" />
          <path d="M 288 216 L 326 214 L 312 262 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
          <path d="M 297 238 Q 308 244 319 237" stroke={INK} strokeWidth={1.9} fill="none" />
          <path d="M 292 204 C 286 196, 298 190, 300 198 C 304 192, 310 202, 302 208 C 306 214, 292 214, 292 204 Z" stroke={SUN_RED} strokeWidth={2} fill="rgba(217, 56, 56, 0.24)" />
          <path d="M 305 196 C 301 186, 315 184, 316 193 C 324 190, 326 202, 316 205 C 314 212, 303 206, 305 196 Z" stroke={MOON_YELLOW} strokeWidth={2} fill="rgba(234, 179, 8, 0.32)" />
          <path d="M 318 206 C 316 198, 328 196, 330 204 C 336 206, 330 216, 322 214 C 316 215, 314 210, 318 206 Z" stroke={SUN_RED} strokeWidth={2} fill="rgba(217, 56, 56, 0.24)" />
        </g>

        {/* Right arm waving */}
        <g className={styles.dollWave}>
          <circle cx="416" cy="194" r="3" fill={INK} stroke="none" />
          <path d="M 416 194 L 448 174 L 460 142" stroke={INK} strokeWidth={2.8} fill="none" />
          <path d="M 456 142 L 458 130 M 460 141 L 465 130 M 463 143 L 470 135" stroke={INK} strokeWidth={2} />
        </g>

        {/* Peaked dress cap + smiling face */}
        <g className={styles.dollHead}>
          <circle cx="387" cy="150" r="27" stroke={INK} strokeWidth={2.6} fill="#ffffff" />
          <path d="M 353 134 L 363 111 L 411 111 L 421 134 Z" stroke={INK} strokeWidth={2.4} fill={UNIFORM_OLIVE} />
          <path d="M 354 131 Q 387 125 420 131" stroke={MOON_YELLOW} strokeWidth={2.8} fill="none" />
          <path d="M 349 134 Q 387 127 427 134 L 423 141 Q 387 136 351 141 Z" stroke={INK} strokeWidth={2.2} fill={INK} />
          <circle cx="387" cy="121" r="4" stroke={MOON_YELLOW} strokeWidth={1.8} fill="rgba(234, 179, 8, 0.55)" />
          <circle cx="377" cy="150" r="2.5" fill={INK} stroke="none" />
          <circle cx="398" cy="149" r="2.5" fill={INK} stroke="none" />
          <path d="M 375 162 Q 388 174 401 161" stroke={INK} strokeWidth={2.2} fill="none" />
        </g>
      </g>

      {/* ===== CENTER TRANSITION ARROW: Aug -> Nov 2022 ===== */}
      <path d="M 332 136 Q 388 112 436 132" stroke={SUN_RED} strokeWidth={2.2} strokeDasharray="5 5" data-dash="5 5" fill="none" />
      <path d="M 426 124 L 438 133 L 424 138" stroke={SUN_RED} strokeWidth={2.2} fill="none" />
      <text x="384" y="114" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="13.5" fontWeight="700" fill={SUN_RED}>
        Aug → Nov 2022
      </text>

      {/* ===== RIGHT HALF: ÉCOLE 42 SEOUL STUDENT COUNCIL PRESIDENT (1,200 STUDENTS) ===== */}
      {/* 42 SEOUL banner */}
      <path d="M 442 54 L 548 50 L 550 116 L 440 120 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
      <text x="495" y="94" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontSize="36" fontWeight="800" fill={INK}>
        42
      </text>
      <text x="495" y="111" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700" fill={INK}>
        SEOUL
      </text>

      {/* Podium */}
      <path d="M 452 298 L 552 296 L 556 348 L 448 349 Z" stroke={INK} strokeWidth={2.4} fill="#ffffff" />
      <path d="M 452 318 L 554 316" stroke={INK} strokeWidth={1.5} />
      <text x="502" y="339" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="13" fontWeight="700" fill={INK}>
        PRESIDENT
      </text>

      {/* Paper-doll President with Megaphone */}
      <g>
        <path d="M 490 256 L 486 297 M 514 256 L 518 297" stroke={INK} strokeWidth={2.6} />
        <path d="M 478 206 L 524 205 L 528 258 L 474 258 Z" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
        <g className={styles.dollHead}>
          <circle cx="501" cy="182" r="19" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
          <path d="M 486 171 Q 501 161 517 171" stroke={INK} strokeWidth={2.1} fill="none" />
          <circle cx="496" cy="182" r="1.9" fill={INK} stroke="none" />
          <circle cx="509" cy="181" r="1.9" fill={INK} stroke="none" />
          <path d="M 497 190 Q 504 195 511 189" stroke={INK} strokeWidth={1.8} fill="none" />
        </g>
        <path d="M 478 218 L 460 234 L 474 244" stroke={INK} strokeWidth={2.3} fill="none" />
        <path d="M 524 214 L 552 204" stroke={INK} strokeWidth={2.4} fill="none" />
        <path d="M 548 194 L 590 180 L 590 220 L 548 208 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
        <path d="M 554 208 L 552 222" stroke={INK} strokeWidth={2.2} />
        <g className={styles.megaphoneWave} stroke={SUN_RED} strokeWidth={2} fill="none">
          <path d="M 600 188 Q 608 200 600 212" />
          <path d="M 612 182 Q 622 200 612 218" />
        </g>
      </g>

      {/* Speech callout with generous side padding */}
      <path
        d="M 572 122 Q 572 100 598 100 L 784 100 Q 810 100 810 122 L 810 144 Q 810 164 784 164 L 614 164 L 586 178 L 598 162 Q 572 158 572 144 Z"
        stroke={INK}
        strokeWidth={2}
        fill="#ffffff"
      />
      <text x="691" y="130" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={INK}>
        Representing 1,200 students!
      </text>
      <text x="691" y="152" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fill="#525d73">
        Student Council President
      </text>

      {/* Cheering stick-figure crowd */}
      {crowdCoords.map(([cx, cy], idx) => (
        <g key={`${cx}-${cy}`} className={idx % 2 === 0 ? styles.crowdOdd : styles.crowdEven}>
          <circle cx={cx} cy={cy} r={9.5} stroke={INK} strokeWidth={1.9} fill="#ffffff" />
          {idx % 4 === 0 && (
            <path d={`M ${cx - 4} ${cy - 9} L ${cx} ${cy - 14} L ${cx + 4} ${cy - 9}`} stroke={INK} strokeWidth={1.3} fill="none" />
          )}
          <circle cx={cx - 2.8} cy={cy - 1} r={1.1} fill={INK} stroke="none" />
          <circle cx={cx + 2.8} cy={cy - 1} r={1.1} fill={INK} stroke="none" />
          <path d={`M ${cx - 2.8} ${cy + 3.5} Q ${cx} ${cy + 6.5} ${cx + 2.8} ${cy + 3.5}`} stroke={INK} strokeWidth={1.2} fill="none" />
          <path d={`M ${cx} ${cy + 9.5} L ${cx} ${cy + 24}`} stroke={INK} strokeWidth={1.9} />
          {idx % 3 === 0 ? (
            <path d={`M ${cx - 11} ${cy + 4} L ${cx} ${cy + 15} L ${cx + 11} ${cy + 4}`} stroke={INK} strokeWidth={1.7} fill="none" />
          ) : (
            <path d={`M ${cx - 9} ${cy + 19} L ${cx} ${cy + 13} L ${cx + 9} ${cy + 19}`} stroke={INK} strokeWidth={1.7} fill="none" />
          )}
        </g>
      ))}
    </g>
  );
}

/* ============================================================================
   SCENE 03: 2022-2024 ÉCOLE 42 PROJECTS (minishell, Philosophers, cub3D, ft_irc,
   ft_transcendence, and HERO Inception-of-Things DevOps!)
   ============================================================================ */
export function Projects42Scene({ boilFilterId }: SceneProps) {
  return (
    <g filter={`url(#${boilFilterId})`} strokeLinecap="round" strokeLinejoin="round">
      {/* Subtle sketchbook divider & title */}
      <text x="64" y="62" fontFamily="var(--font-hand), cursive" fontSize="19" fontWeight="700" fill={INK}>
        42 Seoul Build Log (C / C++ → DevOps)
      </text>
      <path d="M 62 71 Q 220 68 386 71" stroke={VW_BLUE} strokeWidth={2.2} opacity={0.45} fill="none" />

      {/* 1. MINISHELL (Top-left terminal card) */}
      <g transform="rotate(-2 152 152)">
        <path d="M 62 98 L 242 96 L 244 202 L 60 204 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
        <path d="M 62 118 L 242 116" stroke={INK} strokeWidth={1.6} />
        <circle cx="75" cy="108" r="2.8" fill={SUN_RED} stroke="none" />
        <circle cx="86" cy="108" r="2.8" fill={MOON_YELLOW} stroke="none" />
        <circle cx="97" cy="108" r="2.8" fill={SEAME_MINT} stroke="none" />
        <text x="152" y="112" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700" fill={INK}>
          minishell
        </text>
        <text x="74" y="142" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700" fill={SEAME_MINT}>
          $ echo &quot;42&quot; | cat
        </text>
        <text x="74" y="164" fontFamily="var(--font-mono)" fontSize="11.5" fill={INK}>
          fork() · pipe() · AST
        </text>
        <text x="74" y="186" fontFamily="var(--font-hand), cursive" fontSize="12.5" fill="#525d73">
          Unix shell in C
        </text>
      </g>

      {/* 2. PHILOSOPHERS (Top-middle dining round table + forks + mutexes!) */}
      <g transform="rotate(1.8 362 152)">
        <path d="M 272 98 L 452 96 L 454 204 L 270 206 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
        <text x="362" y="118" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={INK}>
          Philosophers
        </text>
        {/* Round dining table with spaghetti bowl & 3 tiny stick philosophers + forks */}
        <circle cx="362" cy="158" r="22" stroke={INK} strokeWidth={1.9} fill="rgba(234, 179, 8, 0.14)" />
        <path d="M 352 158 Q 362 150 372 158 Q 362 166 352 158" stroke={SUN_RED} strokeWidth={1.5} fill="none" />
        {/* 3 stick-figure heads around table */}
        <circle cx="362" cy="128" r="6" stroke={INK} strokeWidth={1.7} fill="#ffffff" />
        <circle cx="332" cy="168" r="6" stroke={INK} strokeWidth={1.7} fill="#ffffff" />
        <circle cx="392" cy="168" r="6" stroke={INK} strokeWidth={1.7} fill="#ffffff" />
        {/* Little forks between them */}
        <path d="M 342 142 L 348 148 M 382 142 L 376 148 M 362 184 L 362 191" stroke={INK} strokeWidth={1.8} />
        <text x="362" y="198" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.8" fill="#525d73">
          threads &amp; mutexes
        </text>
      </g>

      {/* 3. cub3D (Bottom-left 3D raycasting wireframe corridor!) */}
      <g transform="rotate(1.5 152 292)">
        <path d="M 62 234 L 242 232 L 244 344 L 60 346 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
        <text x="152" y="253" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={INK}>
          cub3D · Raycasting
        </text>
        {/* Retro 3D hallway perspective lines */}
        <path d="M 80 264 L 224 264 L 224 330 L 80 330 Z" stroke={INK} strokeWidth={1.7} fill="rgba(29, 78, 216, 0.06)" />
        <path d="M 122 282 L 182 282 L 182 312 L 122 312 Z" stroke={VW_BLUE} strokeWidth={1.7} fill="#ffffff" />
        <path d="M 80 264 L 122 282 M 224 264 L 182 282 M 80 330 L 122 312 M 224 330 L 182 312" stroke={INK} strokeWidth={1.5} />
        {/* Floor shading */}
        <path d="M 80 330 L 122 312 L 182 312 L 224 330 Z" fill="rgba(5, 150, 105, 0.16)" stroke="none" />
      </g>

      {/* 4. ft_irc + ft_transcendence Pong (Bottom-middle dual mini card) */}
      <g transform="rotate(-1.8 362 292)">
        <path d="M 272 234 L 452 232 L 454 344 L 270 346 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
        <text x="362" y="253" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="13.5" fontWeight="700" fill={INK}>
          ft_irc &amp; ft_transcendence
        </text>
        {/* Retro Pong court */}
        <path d="M 288 264 L 436 264 L 436 322 L 288 322 Z" stroke={INK} strokeWidth={1.7} fill="rgba(20, 24, 36, 0.05)" />
        <path d="M 362 266 L 362 320" stroke={INK} strokeWidth={1.3} strokeDasharray="4 4" data-dash="4 4" />
        {/* Paddles + bouncing ball */}
        <path d="M 298 278 L 298 302 M 426 286 L 426 310" stroke={INK} strokeWidth={3.2} />
        <g className={styles.confettiAnim}>
          <circle cx="378" cy="288" r="4.5" fill={SUN_RED} stroke={INK} strokeWidth={1.3} />
        </g>
        <text x="362" y="338" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fill="#525d73">
          C++ Sockets · Full-Stack Pong
        </text>
      </g>

      {/* Curving red highlight arrow from C/C++ projects -> DevOps Hero Card */}
      <path d="M 464 218 Q 496 200 524 214" stroke={SUN_RED} strokeWidth={2.4} strokeDasharray="5 5" data-dash="5 5" fill="none" />
      <path d="M 514 206 L 526 215 L 512 220" stroke={SUN_RED} strokeWidth={2.4} fill="none" />

      {/* 5. HERO CENTERPIECE: INCEPTION-OF-THINGS (DevOps Spark — K3s + Vagrant + ArgoCD!) */}
      <g transform="rotate(-1.8 688 214)">
        {/* Crooked taped DevOps highlight card */}
        <path
          d="M 538 92 L 836 88 L 842 336 L 534 340 Z"
          stroke={VW_BLUE}
          strokeWidth={2.4}
          strokeDasharray="6 5"
          data-dash="6 5"
          fill="#ffffff"
        />
        <path d="M 664 76 L 714 74 L 716 94 L 662 96 Z" stroke={INK} strokeWidth={1.3} fill="rgba(29, 78, 216, 0.22)" />

        <text x="688" y="122" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="19" fontWeight="700" fill={VW_BLUE}>
          Inception-of-Things
        </text>
        <text x="688" y="141" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" fill={SUN_RED}>
          ★ The DevOps Spark!
        </text>

        {/* Spinning K3s Kubernetes wheel */}
        <g className={styles.gearAnim}>
          <circle cx="622" cy="206" r="28" stroke={VW_BLUE} strokeWidth={2.5} fill="rgba(29, 78, 216, 0.1)" />
          <circle cx="622" cy="206" r="8" stroke={VW_BLUE} strokeWidth={2} fill="#ffffff" />
          <path d="M 622 170 L 622 242 M 586 206 L 658 206 M 596 180 L 648 232 M 648 180 L 596 232" stroke={VW_BLUE} strokeWidth={2.2} />
        </g>

        {/* GitOps arrow -> K3s Cluster Nodes */}
        <path d="M 664 206 L 702 206 M 694 199 L 704 206 L 694 213" stroke={INK} strokeWidth={2.2} fill="none" />

        {/* Mini K3s Server + Worker Nodes */}
        <path d="M 716 172 L 814 170 L 816 202 L 714 204 Z" stroke={INK} strokeWidth={2} fill="rgba(5, 150, 105, 0.14)" />
        <text x="765" y="192" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700" fill={INK}>
          K3s + ArgoCD
        </text>
        <path d="M 716 214 L 814 212 L 816 244 L 714 246 Z" stroke={INK} strokeWidth={2} fill="rgba(234, 179, 8, 0.14)" />
        <text x="765" y="234" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700" fill={INK}>
          Vagrant + K3d
        </text>

        {/* Bottom tag line */}
        <path d="M 564 274 L 812 272 L 814 314 L 562 316 Z" stroke={INK} strokeWidth={1.8} fill="rgba(29, 78, 216, 0.08)" />
        <text x="688" y="300" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={INK}>
          Next stop → Germany &amp; DevOps!
        </text>
      </g>
    </g>
  );
}

/* ============================================================================
   SCENE 04: 2024 MOVING TO GERMANY -> VOLKSWAGEN SEA:ME (WOLFSBURG)
   ============================================================================ */
export function SeameGermanyScene({ boilFilterId }: SceneProps) {
  return (
    <g filter={`url(#${boilFilterId})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M 48 342 Q 460 336 872 342" stroke={INK} strokeWidth={2.2} fill="none" />

      {/* Left: COLORIZED SEOUL SKYLINE (Sky-blue Lotte Tower + Green Namsan + Red/Slate Sungnyemun + Taegeukgi!) */}
      <g>
        {/* Lotte World Tower with light sky-blue glass wash */}
        <path d="M 58 340 L 70 148 L 78 148 L 90 340 Z" stroke={INK} strokeWidth={1.8} fill="rgba(56, 189, 248, 0.22)" />
        <path d="M 65 210 L 83 210 M 63 255 L 85 255 M 61 300 L 87 300 M 74 148 L 74 340" stroke={VW_BLUE} strokeWidth={1} opacity={0.42} />

        {/* Green Namsan hill + Namsan Seoul Tower firmly planted on hill crest */}
        <path d="M 130 318 L 130 218 L 138 218 L 138 318 Z" stroke={INK} strokeWidth={2} fill="#ffffff" />
        <path d="M 96 340 Q 134 288 172 340 Z" stroke={INK} strokeWidth={2} fill="rgba(34, 197, 94, 0.24)" />
        <path d="M 116 218 L 152 218 L 148 200 L 120 200 Z" stroke={INK} strokeWidth={2} fill="rgba(239, 68, 68, 0.26)" />
        <path d="M 134 200 L 134 166" stroke={SUN_RED} strokeWidth={2} />

        {/* Authentic Sungnyemun / Namdaemun (warm granite stone arch + dancheong red/teal wood + deep charcoal-ink curved tiled roofs!) */}
        {/* Warm granite stone wall base + masonry lines */}
        <path d="M 176 340 L 176 312 L 244 312 L 244 340 Z" stroke={INK} strokeWidth={2} fill="#e5dfd3" />
        <path d="M 178 322 L 198 322 M 222 322 L 242 322 M 178 331 L 198 331 M 222 331 L 242 331" stroke="#8b8273" strokeWidth={1.1} />
        {/* Hongyemun stone archway */}
        <path d="M 199 340 L 199 324 Q 210 315 221 324 L 221 340 Z" stroke={INK} strokeWidth={1.8} fill="#ffffff" />
        {/* Lower wooden pavilion: vermilion red pillars + dancheong teal eaves accent */}
        <path d="M 183 312 L 183 298 L 237 298 L 237 312 Z" stroke={INK} strokeWidth={1.7} fill="#d9483b" />
        <path d="M 183 298 L 237 298 L 237 303 L 183 303 Z" fill="#1d7a6e" stroke="none" />
        {/* Upper wooden pavilion */}
        <path d="M 190 288 L 190 278 L 230 278 L 230 288 Z" stroke={INK} strokeWidth={1.5} fill="#d9483b" />
        <path d="M 190 278 L 230 278 L 230 282 L 190 282 Z" fill="#1d7a6e" stroke="none" />
        {/* Lower dark charcoal-ink Giwa tiled roof with upturned eaves & tile ribs! */}
        <path d="M 163 302 Q 210 295 257 302 L 244 287 Q 210 293 176 287 Z" stroke={INK} strokeWidth={2} fill="#334155" />
        <path d="M 184 290 L 180 299 M 196 291 L 194 299 M 210 292 L 210 299 M 224 291 L 226 299 M 236 290 L 240 299" stroke="#94a3b8" strokeWidth={1} opacity={0.65} />
        {/* Upper dark charcoal-ink Giwa tiled roof with ridge crest & tile ribs! */}
        <path d="M 173 284 Q 210 278 247 284 L 235 268 Q 210 273 185 268 Z" stroke={INK} strokeWidth={1.9} fill="#263244" />
        <path d="M 184 268 Q 210 272 236 268" stroke="#cbd5e1" strokeWidth={1.3} fill="none" />
        <path d="M 192 271 L 189 281 M 204 272 L 203 281 M 216 272 L 217 281 M 228 271 L 231 281" stroke="#94a3b8" strokeWidth={1} opacity={0.65} />

        {/* Hand-drawn South Korea Flag (태극기!) right beside Seoul, KR */}
        <g transform="translate(86, 353)">
          <rect x="0" y="0" width="28" height="19" rx="2" stroke={INK} strokeWidth={1.5} fill="#ffffff" />
          {/* Red top half & blue bottom half of Taegeuk circle */}
          <path d="M 10 9.5 A 4.2 4.2 0 0 1 18.4 9.5 Z" fill={SUN_RED} stroke="none" />
          <path d="M 18.4 9.5 A 4.2 4.2 0 0 1 10 9.5 Z" fill={VW_BLUE} stroke="none" />
          {/* 4 corner trigrams (건곤감리) */}
          <path d="M 4 4 L 7 6.5 M 24 4 L 21 6.5 M 4 15 L 7 12.5 M 24 15 L 21 12.5" stroke={INK} strokeWidth={1.3} />
        </g>
        <text x="122" y="368" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={INK}>
          Seoul, KR
        </text>
      </g>

      {/* Winding DOTTED flight path preserved via data-dash="7 8"! */}
      <path
        d="M 162 184 C 234 94, 336 86, 412 134 C 446 156, 474 128, 506 122"
        stroke={INK}
        strokeWidth={2.2}
        strokeDasharray="7 8"
        data-dash="7 8"
        fill="none"
      />

      {/* Wobbly paper airplane flying along the dotted arc */}
      <g className={styles.planeAnim}>
        <path d="M 314 108 L 372 98 L 332 130 L 326 116 Z" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
        <path d="M 372 98 L 326 116 L 328 132" stroke={INK} strokeWidth={1.8} fill="none" />
      </g>

      {/* Paper-doll Sejoon arriving in Germany with wrench beside VW car */}
      <g>
        <g className={styles.dollHead}>
          <circle cx="468" cy="242" r="16" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
          <circle cx="465" cy="241" r="1.7" fill={INK} stroke="none" />
          <circle cx="475" cy="241" r="1.7" fill={INK} stroke="none" />
          <path d="M 465 249 Q 470 253 475 249" stroke={INK} strokeWidth={1.6} fill="none" />
        </g>
        <path d="M 454 260 L 482 259 L 486 306 L 450 307 Z" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
        <path d="M 460 307 L 456 340 M 478 307 L 482 340" stroke={INK} strokeWidth={2.4} />
        <g className={styles.dollType}>
          <path d="M 482 270 L 510 264" stroke={INK} strokeWidth={2.3} />
          {/* Little wrench */}
          <path d="M 510 264 L 524 256 M 522 252 C 527 250, 530 256, 526 260" stroke={INK} strokeWidth={2.1} fill="none" />
        </g>
      </g>

      {/* PLAYFUL COLORED HAND-DRAWN PAPER STICKERS: Volkswagen (blue VW) + SEA:ME (mint ring)! */}
      <g transform="rotate(-6 558 118)">
        {/* Crooked paper scrap + tape strip for Volkswagen emblem */}
        <path
          d="M 514 84 L 602 80 L 606 154 L 510 158 Z"
          stroke={INK}
          strokeWidth={1.4}
          strokeDasharray="4 4"
          data-dash="4 4"
          fill="#ffffff"
        />
        <path d="M 544 74 L 574 72 L 576 86 L 542 88 Z" stroke={INK} strokeWidth={1.2} fill="rgba(234, 179, 8, 0.28)" />
        {/* Clumsy blue crayon VW circle emblem */}
        <circle cx="558" cy="119" r="26" stroke={VW_BLUE} strokeWidth={3} fill="rgba(29, 78, 216, 0.14)" />
        {/* Playful hand-drawn V stacked over W */}
        <path d="M 546 101 L 558 118 L 570 101" stroke={VW_BLUE} strokeWidth={3} fill="none" />
        <path d="M 538 111 L 549 135 L 558 121 L 567 135 L 578 111" stroke={VW_BLUE} strokeWidth={3} fill="none" />
      </g>

      {/* Playful hand-drawn mint SEA:ME segmented circle sticker */}
      <g transform="rotate(5 680 124)">
        <path
          d="M 636 88 L 724 84 L 728 160 L 632 162 Z"
          stroke={INK}
          strokeWidth={1.4}
          strokeDasharray="4 4"
          data-dash="4 4"
          fill="#ffffff"
        />
        <path d="M 664 78 L 696 76 L 698 90 L 662 92 Z" stroke={INK} strokeWidth={1.2} fill="rgba(5, 150, 105, 0.2)" />
        <circle
          cx="680"
          cy="123"
          r="27"
          stroke={SEAME_MINT}
          strokeWidth={2.6}
          strokeDasharray="24 11"
          data-dash="24 11"
          fill="rgba(5, 150, 105, 0.08)"
        />
        <text x="680" y="128" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={INK}>
          sea:me
        </text>
      </g>

      {/* Right: Wolfsburg iconic 4-chimney VW Kraftwerk silhouette + VW SEA:ME Car + German Flag! */}
      <g>
        {/* Iconic 4 red-brick smokestacks of Volkswagen Wolfsburg Kraftwerk in background */}
        <g opacity={0.65}>
          <path d="M 564 260 L 566 190 L 574 190 L 576 260 Z M 586 254 L 588 188 L 596 188 L 598 254 Z M 608 248 L 610 186 L 618 186 L 620 248 Z M 630 244 L 632 186 L 640 186 L 642 244 Z" stroke={INK} strokeWidth={1.6} fill="rgba(180, 83, 9, 0.28)" />
          <path d="M 570 184 Q 574 176 580 179 M 592 182 Q 596 174 602 177" stroke={INK} strokeWidth={1.3} fill="none" />
        </g>

        <path
          d="M 544 314 L 552 270 L 592 262 L 626 222 L 732 220 L 770 260 L 820 268 L 826 314 Z"
          stroke={INK}
          strokeWidth={2.7}
          fill="#ffffff"
        />
        <path d="M 606 260 L 632 230 L 678 230 L 678 260 Z" stroke={INK} strokeWidth={2} fill="rgba(29, 78, 216, 0.08)" />
        <path d="M 690 230 L 726 230 L 756 260 L 690 260 Z" stroke={INK} strokeWidth={2} fill="rgba(29, 78, 216, 0.08)" />
        <circle cx="816" cy="286" r="6" stroke={MOON_YELLOW} strokeWidth={2.2} fill="rgba(234, 179, 8, 0.4)" />
        {/* Tiny blue VW hood badge right on the car door */}
        <circle cx="628" cy="288" r="11" stroke={VW_BLUE} strokeWidth={2.1} fill="rgba(29, 78, 216, 0.14)" />
        <path d="M 622 282 L 628 294 L 634 282" stroke={VW_BLUE} strokeWidth={1.8} fill="none" />

        <circle cx="606" cy="318" r="23" stroke={INK} strokeWidth={2.8} fill="#ffffff" />
        <circle cx="606" cy="318" r="8.5" stroke={INK} strokeWidth={2} fill="none" />
        <circle cx="762" cy="318" r="23" stroke={INK} strokeWidth={2.8} fill="#ffffff" />
        <circle cx="762" cy="318" r="8.5" stroke={INK} strokeWidth={2} fill="none" />

        <text x="702" y="295" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="17" fontWeight="700" fill={INK}>
          SEA:ME
        </text>
        {/* Hand-drawn German Flag (black / red / gold) beside Wolfsburg, Germany */}
        <g transform="translate(596, 353)">
          <rect x="0" y="0" width="26" height="6" fill={INK} stroke="none" />
          <rect x="0" y="6" width="26" height="6" fill={SUN_RED} stroke="none" />
          <rect x="0" y="12" width="26" height="6" fill={DE_GOLD} stroke="none" />
          <rect x="0" y="0" width="26" height="18" rx="2" stroke={INK} strokeWidth={1.4} fill="none" />
        </g>
        <text x="630" y="368" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={INK}>
          Wolfsburg, Germany
        </text>

        {/* Spinning ARM64 CI/CD gear + timing label */}
        <g className={styles.gearAnim}>
          <circle cx="774" cy="184" r="16" stroke={INK} strokeWidth={2.2} fill="#ffffff" />
          <circle cx="774" cy="184" r="5.5" stroke={INK} strokeWidth={1.8} fill="none" />
          <path d="M 774 162 L 774 168 M 774 200 L 774 206 M 752 184 L 758 184 M 790 184 L 796 184 M 758 168 L 763 173 M 785 195 L 790 200 M 790 168 L 785 173 M 763 195 L 758 200" stroke={INK} strokeWidth={2.1} />
        </g>
        <text x="802" y="180" fontFamily="var(--font-hand), cursive" fontSize="14.5" fontWeight="700" fill={INK}>
          ARM64
        </text>
        <text x="802" y="199" fontFamily="var(--font-mono)" fontSize="12.5" fill={SUN_RED} fontWeight="700">
          2d → 1h
        </text>
      </g>
    </g>
  );
}

/* ============================================================================
   SCENE 05: 2025-2026 CLOUDCOPS GMBH (CLIENT STICKERS + K8S + TERRAFORM + -82% / -98%)
   ============================================================================ */
export function CloudCopsScene({ boilFilterId }: SceneProps) {
  return (
    <g filter={`url(#${boilFilterId})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M 48 340 Q 460 334 872 340" stroke={INK} strokeWidth={2.2} fill="none" />

      {/* TOP-LEFT: PLAYFUL CLOUDCOPS PAPER STICKER (indigo CC cloud + silly cop cap!) */}
      <g transform="rotate(-2.5 196 104)">
        <path
          d="M 56 58 L 338 54 L 342 152 L 52 156 Z"
          stroke={INK}
          strokeWidth={1.5}
          strokeDasharray="5 5"
          data-dash="5 5"
          fill="#ffffff"
        />
        <path d="M 178 46 L 218 44 L 220 60 L 176 62 Z" stroke={INK} strokeWidth={1.2} fill="rgba(59, 83, 153, 0.22)" />

        {/* Indigo interlocking CC cloud mark */}
        <path
          d="M 118 96 C 106 78, 78 88, 80 110 C 82 130, 106 136, 122 124"
          stroke={CLOUDCOPS_BLUE}
          strokeWidth={4.6}
          fill="rgba(59, 83, 153, 0.14)"
        />
        <path d="M 94 86 C 98 68, 128 66, 134 82" stroke={CLOUDCOPS_BLUE} strokeWidth={4.2} fill="none" />
        <path
          d="M 162 96 C 150 80, 124 88, 126 110 C 128 130, 152 136, 164 120"
          stroke={CLOUDCOPS_BLUE}
          strokeWidth={4.6}
          fill="rgba(59, 83, 153, 0.14)"
        />
        {/* Silly little cop cap on top of the CC cloud */}
        <g transform="rotate(-10 114 68)">
          <path d="M 96 70 L 102 56 L 128 56 L 134 70 Z" stroke={INK} strokeWidth={1.8} fill={CLOUDCOPS_BLUE} />
          <path d="M 92 70 Q 115 66 138 70" stroke={INK} strokeWidth={2.4} fill="none" />
          <circle cx="115" cy="63" r="2.6" fill={MOON_YELLOW} stroke="none" />
        </g>

        <text x="176" y="114" fontFamily="var(--font-hand), cursive" fontSize="26" fontWeight="700" fill={CLOUDCOPS_BLUE}>
          CloudCops
        </text>
        <text x="178" y="135" fontFamily="var(--font-mono)" fontSize="10" fill="#525d73">
          K8s · Terraform · GitOps
        </text>
      </g>

      {/* TOP-RIGHT: PLAYFUL TAPED CLIENT STICKERS (Raiffeisenbank, hasenkamp, Volkswagen!) */}
      <g>
        <text x="382" y="64" fontFamily="var(--font-hand), cursive" fontSize="13.5" fontWeight="700" fill="#525d73">
          Client platforms built with:
        </text>

        {/* Sticker 1: Raiffeisenbank (iconic bright yellow square + black gable cross!) */}
        <g transform="rotate(-2.5 442 110)">
          <path d="M 374 78 L 512 75 L 514 138 L 372 141 Z" stroke={INK} strokeWidth={1.3} strokeDasharray="4 4" data-dash="4 4" fill="#ffffff" />
          <path d="M 426 68 L 458 66 L 460 80 L 424 82 Z" stroke={INK} strokeWidth={1.1} fill="rgba(250, 204, 21, 0.35)" />
          {/* Yellow Raiffeisen square + black gable cross */}
          <rect x="384" y="92" width="32" height="32" rx="3" stroke={INK} strokeWidth={1.8} fill="#fde047" />
          <path d="M 390 116 L 410 98 M 410 116 L 390 98 M 390 98 L 396 96 M 410 98 L 404 96" stroke={INK} strokeWidth={2.4} fill="none" />
          <text x="424" y="108" fontFamily="var(--font-hand), cursive" fontSize="13.5" fontWeight="700" fill={INK}>
            Raiffeisen
          </text>
          <text x="424" y="124" fontFamily="var(--font-mono)" fontSize="10" fill="#525d73">
            Bank
          </text>
        </g>

        {/* Sticker 2: hasenkamp (black lowercase wordmark + slanted bright yellow square accent!) */}
        <g transform="rotate(2.2 590 110)">
          <path d="M 526 78 L 654 75 L 656 138 L 524 141 Z" stroke={INK} strokeWidth={1.3} strokeDasharray="4 4" data-dash="4 4" fill="#ffffff" />
          <path d="M 576 68 L 606 66 L 608 80 L 574 82 Z" stroke={INK} strokeWidth={1.1} fill="rgba(250, 204, 21, 0.35)" />
          {/* Slanted yellow square accent */}
          <path d="M 544 86 L 564 84 L 560 100 L 540 102 Z" stroke={INK} strokeWidth={1.5} fill="#fde047" />
          <text x="590" y="122" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontSize="17" fontWeight="800" fill={INK}>
            hasenkamp
          </text>
        </g>

        {/* Sticker 3: Volkswagen (mini blue circular VW emblem!) */}
        <g transform="rotate(-3 718 110)">
          <path d="M 672 78 L 764 75 L 766 138 L 670 141 Z" stroke={INK} strokeWidth={1.3} strokeDasharray="4 4" data-dash="4 4" fill="#ffffff" />
          <path d="M 704 68 L 732 66 L 734 80 L 702 82 Z" stroke={INK} strokeWidth={1.1} fill="rgba(29, 78, 216, 0.22)" />
          <circle cx="718" cy="108" r="21" stroke={VW_BLUE} strokeWidth={2.5} fill="rgba(29, 78, 216, 0.14)" />
          <path d="M 708 94 L 718 107 L 728 94" stroke={VW_BLUE} strokeWidth={2.5} fill="none" />
          <path d="M 702 102 L 711 121 L 718 110 L 725 121 L 734 102" stroke={VW_BLUE} strokeWidth={2.5} fill="none" />
        </g>
      </g>

      {/* BOTTOM-LEFT: Shrinking Euro bill stack (-82% K8s spend) */}
      <g>
        <path
          d="M 68 220 L 138 218 L 140 338 L 66 339 Z"
          stroke={INK}
          strokeWidth={1.9}
          strokeDasharray="5 5"
          data-dash="5 5"
          fill="rgba(34, 197, 94, 0.08)"
        />
        <path
          d="M 74 248 L 132 247 M 74 276 L 133 275 M 74 304 L 134 303"
          stroke={INK}
          strokeWidth={1.3}
          strokeDasharray="4 4"
          data-dash="4 4"
          opacity={0.55}
        />
        <text x="103" y="240" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="16" fill={INK}>
          € € €
        </text>
        <path d="M 148 244 Q 180 254 192 292" stroke={SUN_RED} strokeWidth={2.4} fill="none" />
        <path d="M 183 286 L 194 294 L 198 281" stroke={SUN_RED} strokeWidth={2.2} fill="none" />
        <path d="M 196 308 L 250 307 L 252 338 L 194 339 Z" stroke={INK} strokeWidth={2.4} fill="rgba(34, 197, 94, 0.22)" />
        <text x="223" y="329" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="16" fontWeight="700" fill={INK}>
          €
        </text>
        <text x="148" y="200" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="16" fontWeight="700" fill={SUN_RED}>
          -82% K8s spend
        </text>
      </g>

      {/* BOTTOM-CENTER: KUBERNETES + TERRAFORM IaC + HA CLUSTER NODES! */}
      <g>
        {/* Spinning blue Kubernetes wheel */}
        <g className={styles.gearAnim}>
          <circle cx="348" cy="216" r="24" stroke={VW_BLUE} strokeWidth={2.4} fill="rgba(29, 78, 216, 0.12)" />
          <circle cx="348" cy="216" r="7" stroke={VW_BLUE} strokeWidth={2} fill="#ffffff" />
          <path d="M 348 184 L 348 248 M 316 216 L 380 216 M 325 193 L 371 239 M 371 193 L 325 239" stroke={VW_BLUE} strokeWidth={2.1} />
        </g>
        <text x="348" y="262" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700" fill={VW_BLUE}>
          Kubernetes
        </text>

        {/* Purple hand-drawn Terraform isometric blocks (IaC!) */}
        <g transform="translate(420, 186)">
          {/* Block 1 (top-left) */}
          <path d="M 0 0 L 18 10 L 18 30 L 0 20 Z" stroke={TF_PURPLE} strokeWidth={2} fill="rgba(124, 58, 237, 0.28)" />
          {/* Block 2 (center) */}
          <path d="M 22 12 L 40 22 L 40 42 L 22 32 Z" stroke={TF_PURPLE} strokeWidth={2} fill="rgba(124, 58, 237, 0.42)" />
          {/* Block 3 (right) */}
          <path d="M 44 22 L 62 12 L 62 32 L 44 42 Z" stroke={TF_PURPLE} strokeWidth={2} fill="rgba(124, 58, 237, 0.22)" />
          {/* Block 4 (bottom) */}
          <path d="M 22 38 L 40 48 L 40 66 L 22 56 Z" stroke={TF_PURPLE} strokeWidth={2} fill="rgba(124, 58, 237, 0.34)" />
        </g>
        <text x="452" y="262" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700" fill={TF_PURPLE}>
          Terraform
        </text>

        {/* Connected K8s HA Cluster Server Nodes sitting on the ground! */}
        <path d="M 332 294 L 372 294 M 426 294 L 466 294" stroke={VW_BLUE} strokeWidth={1.6} strokeDasharray="4 4" data-dash="4 4" />
        {/* Node 1 */}
        <path d="M 288 278 L 332 277 L 334 338 L 286 339 Z" stroke={INK} strokeWidth={2} fill="#ffffff" />
        <path d="M 294 294 L 326 293 M 294 312 L 326 311" stroke={INK} strokeWidth={1.4} />
        <circle cx="299" cy="286" r="2.2" fill={SEAME_MINT} stroke="none" />
        {/* Node 2 (Control Plane) */}
        <path d="M 372 274 L 426 273 L 428 338 L 370 339 Z" stroke={VW_BLUE} strokeWidth={2.2} fill="rgba(29, 78, 216, 0.08)" />
        <path d="M 380 292 L 418 291 M 380 310 L 418 309" stroke={INK} strokeWidth={1.4} />
        <circle cx="386" cy="283" r="2.3" fill={SEAME_MINT} stroke="none" />
        <circle cx="395" cy="283" r="2.3" fill={VW_BLUE} stroke="none" />
        <text x="399" y="329" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700" fill={VW_BLUE}>
          HA K8s
        </text>
        {/* Node 3 */}
        <path d="M 466 278 L 510 277 L 512 338 L 464 339 Z" stroke={INK} strokeWidth={2} fill="#ffffff" />
        <path d="M 472 294 L 504 293 M 472 312 L 504 311" stroke={INK} strokeWidth={1.4} />
        <circle cx="477" cy="286" r="2.2" fill={SEAME_MINT} stroke="none" />
      </g>

      {/* BOTTOM-RIGHT: Paper-doll Sejoon with Trivy Shield & Mesh Swatter vs CVE Bugs */}
      <g>
        <g className={styles.dollHead}>
          <circle cx="634" cy="212" r="19" stroke={INK} strokeWidth={2.4} fill="#ffffff" />
          <circle cx="630" cy="211" r="2" fill={INK} stroke="none" />
          <circle cx="642" cy="210" r="2" fill={INK} stroke="none" />
          <path d="M 630 220 Q 638 225 644 219" stroke={INK} strokeWidth={1.8} fill="none" />
        </g>
        <path d="M 616 234 L 652 233 L 656 294 L 612 295 Z" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
        <path d="M 624 295 L 618 338 M 646 295 L 652 338" stroke={INK} strokeWidth={2.5} />

        {/* Security shield */}
        <path d="M 576 244 L 612 240 L 608 284 Q 593 300 578 284 Z" stroke={SEAME_MINT} strokeWidth={2.4} fill="rgba(5, 150, 105, 0.14)" />
        <path d="M 588 264 L 594 272 L 605 254" stroke={SEAME_MINT} strokeWidth={2.3} fill="none" />

        {/* Mesh fly-swatter */}
        <g className={styles.dollType}>
          <path d="M 652 246 L 700 232" stroke={INK} strokeWidth={2.4} />
          <path d="M 698 214 L 732 210 L 734 242 L 700 244 Z" stroke={INK} strokeWidth={2.1} fill="#ffffff" />
          <path d="M 709 213 L 711 243 M 721 212 L 723 242 M 700 224 L 733 221 M 700 234 L 733 232" stroke={INK} strokeWidth={1.2} />
        </g>

        {/* Cartoon CVE bugs crossed out */}
        <g className={styles.confettiAnim}>
          <circle cx="776" cy="222" r="10" stroke={INK} strokeWidth={2} fill="#ffffff" />
          <path d="M 771 212 L 766 204 M 781 212 L 786 204 M 766 219 L 758 217 M 766 225 L 758 228 M 786 219 L 794 217 M 786 225 L 794 228" stroke={INK} strokeWidth={1.5} />
          <path d="M 762 214 L 790 230 M 762 230 L 790 214" stroke={SUN_RED} strokeWidth={2.2} />
          <circle cx="816" cy="260" r="9.5" stroke={INK} strokeWidth={2} fill="#ffffff" />
          <path d="M 812 250 L 808 243 M 820 250 L 825 243 M 806 258 L 799 256 M 806 264 L 799 267 M 826 258 L 833 256 M 826 264 L 833 267" stroke={INK} strokeWidth={1.5} />
          <path d="M 803 252 L 829 268 M 803 268 L 829 252" stroke={SUN_RED} strokeWidth={2.2} />
        </g>
        <text x="782" y="186" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="16.5" fontWeight="700" fill={INK}>
          -98% CVEs!
        </text>
      </g>

      {/* German Flag + Bielefeld, DE cleanly below ground */}
      <g transform="translate(68, 353)">
        <rect x="0" y="0" width="24" height="5.5" fill={INK} stroke="none" />
        <rect x="0" y="5.5" width="24" height="5.5" fill={SUN_RED} stroke="none" />
        <rect x="0" y="11" width="24" height="5.5" fill={DE_GOLD} stroke="none" />
        <rect x="0" y="0" width="24" height="16.5" rx="1.8" stroke={INK} strokeWidth={1.4} fill="none" />
      </g>
      <text x="100" y="368" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={INK}>
        Bielefeld, Germany
      </text>
    </g>
  );
}

/* ============================================================================
   SCENE 06: 2026+ DKV MOBILITY (REAL ORANGE/OVAL LOGO + DÜSSELDORF 겹벚꽃 + ASTON DIPLOMA)
   ============================================================================ */
export function DkvAstonScene({ boilFilterId }: SceneProps) {
  return (
    <g filter={`url(#${boilFilterId})`} strokeLinecap="round" strokeLinejoin="round">
      {/* Winding European highway */}
      <path d="M 48 326 Q 270 302 468 324 T 872 318" stroke={INK} strokeWidth={2.5} fill="none" />
      <path
        d="M 56 340 Q 270 316 468 338 T 870 332"
        stroke={INK}
        strokeWidth={1.6}
        strokeDasharray="12 10"
        data-dash="12 10"
        fill="none"
      />

      {/* DÜSSELDORF CITY DETAILS: Double cherry blossoms (겹벚꽃) + Rheinturm + Rheinkniebrücke Harp Bridge + MedienHafen Gehry + German Flag! */}
      <g>
        {/* Cherry blossom branch arching in from upper-left */}
        <path d="M 16 112 Q 74 106 118 86 Q 148 72 178 78" stroke="#5b3a29" strokeWidth={2.4} fill="none" />
        <path d="M 74 105 Q 92 124 114 132" stroke="#5b3a29" strokeWidth={1.8} fill="none" />
        <g>
          <path d="M 52 96 C 42 86, 56 76, 62 86 C 72 78, 82 92, 70 98 C 76 110, 58 114, 54 104 C 44 108, 42 96, 52 96 Z" stroke={SAKURA_PINK} strokeWidth={1.7} fill={SAKURA_SOFT} />
          <circle cx="60" cy="96" r="4.5" stroke={SAKURA_PINK} strokeWidth={1.3} fill="rgba(255, 255, 255, 0.8)" />
          <path d="M 118 76 C 110 64, 126 58, 132 68 C 144 62, 152 76, 140 84 C 144 96, 126 98, 122 88 C 112 92, 110 80, 118 76 Z" stroke={SAKURA_PINK} strokeWidth={1.7} fill={SAKURA_SOFT} />
          <circle cx="129" cy="78" r="4.8" stroke={SAKURA_PINK} strokeWidth={1.3} fill="rgba(255, 255, 255, 0.8)" />
          <path d="M 166 72 C 160 62, 174 58, 178 66 C 188 64, 192 76, 182 82 C 184 92, 168 92, 166 82 Z" stroke={SAKURA_PINK} strokeWidth={1.6} fill={SAKURA_SOFT} />
          <path d="M 104 128 C 98 120, 110 114, 114 122 C 122 120, 126 130, 116 136 C 118 144, 104 144, 104 134 Z" stroke={SAKURA_PINK} strokeWidth={1.6} fill={SAKURA_SOFT} />
          <g className={styles.confettiAnim}>
            <path d="M 152 124 Q 158 118 162 126 Q 156 130 152 124 Z" stroke={SAKURA_PINK} strokeWidth={1.3} fill={SAKURA_SOFT} />
            <path d="M 80 162 Q 86 156 90 164 Q 84 168 80 162 Z" stroke={SAKURA_PINK} strokeWidth={1.3} fill={SAKURA_SOFT} />
            <path d="M 196 108 Q 202 103 206 110 Q 200 114 196 108 Z" stroke={SAKURA_PINK} strokeWidth={1.3} fill={SAKURA_SOFT} />
          </g>
        </g>

        {/* Rheinkniebrücke (Düsseldorf's iconic cable-stayed harp bridge!) */}
        <g opacity={0.85}>
          <path d="M 46 324 L 46 210 M 46 218 L 106 318 M 46 236 L 94 318 M 46 256 L 82 319 M 46 276 L 70 321" stroke="#475569" strokeWidth={1.6} fill="none" />
        </g>

        {/* Colorized MedienHafen Gehry crooked buildings (silver-steel + warm red brick!) */}
        <path d="M 74 321 L 69 272 Q 86 264 98 272 L 95 319 Z" stroke={INK} strokeWidth={1.8} fill="rgba(148, 163, 184, 0.34)" />
        <path d="M 76 283 L 91 281 M 77 296 L 92 294 M 78 309 L 92 307" stroke={INK} strokeWidth={1.2} />
        <path d="M 96 319 L 100 282 Q 108 278 114 283 L 112 318 Z" stroke={INK} strokeWidth={1.6} fill="rgba(220, 38, 38, 0.28)" />

        {/* Colorized Düsseldorf Rheinturm (cool concrete shaft + warm amber-gold observation deck!) */}
        <path d="M 128 317 L 133 162 L 140 162 L 145 317 Z" stroke={INK} strokeWidth={2} fill="rgba(148, 163, 184, 0.22)" />
        <path d="M 118 198 L 155 198 L 151 180 L 122 180 Z" stroke={INK} strokeWidth={2} fill="rgba(245, 158, 11, 0.36)" />
        <path d="M 136.5 162 L 136.5 126" stroke={SUN_RED} strokeWidth={2} />

        {/* Colorized Rhine water wave ribbon under Düsseldorf */}
        <path d="M 46 347 Q 68 340 90 347 T 134 347 T 174 347 L 174 354 Q 134 352 90 354 T 46 354 Z" fill="rgba(59, 130, 246, 0.24)" stroke="none" />
        <path d="M 48 348 Q 68 342 88 348 T 128 348 T 168 348" stroke={VW_BLUE} strokeWidth={1.6} opacity={0.68} fill="none" />
        {/* Hand-drawn German Flag beside Düsseldorf */}
        <g transform="translate(56, 360)">
          <rect x="0" y="0" width="24" height="5.5" fill={INK} stroke="none" />
          <rect x="0" y="5.5" width="24" height="5.5" fill={SUN_RED} stroke="none" />
          <rect x="0" y="11" width="24" height="5.5" fill={DE_GOLD} stroke="none" />
          <rect x="0" y="0" width="24" height="16.5" rx="1.8" stroke={INK} strokeWidth={1.4} fill="none" />
        </g>
        <text x="88" y="375" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={INK}>
          Düsseldorf
        </text>
      </g>

      {/* PLAYFUL REAL DKV MOBILITY PAPER STICKER: Vivid orange rounded box + white oval + bold italic DKV blue! */}
      <g transform="rotate(-3 344 98)">
        <path
          d="M 248 56 L 452 52 L 456 136 L 244 140 Z"
          stroke={INK}
          strokeWidth={1.5}
          strokeDasharray="4 4"
          data-dash="4 4"
          fill="#ffffff"
        />
        <path d="M 330 44 L 368 42 L 370 58 L 328 60 Z" stroke={INK} strokeWidth={1.2} fill="rgba(239, 138, 0, 0.28)" />

        <rect x="262" y="68" width="92" height="58" rx="8" stroke={INK} strokeWidth={2} fill={DKV_ORANGE} />
        <path d="M 268 97 C 268 78, 348 78, 348 97 C 348 116, 268 116, 268 97 Z" stroke={DKV_ORANGE} strokeWidth={1.5} fill="#ffffff" />
        <text
          x="308"
          y="107"
          textAnchor="middle"
          fontFamily="var(--font-display), sans-serif"
          fontSize="27"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-0.03em"
          fill={DKV_BLUE}
        >
          DKV
        </text>
        <text x="364" y="96" fontFamily="var(--font-hand), cursive" fontSize="19" fontWeight="700" fill={DKV_BLUE}>
          Mobility
        </text>
        <text x="364" y="116" fontFamily="var(--font-mono)" fontSize="10.2" fontWeight="700" fill={DKV_ORANGE}>
          Toll · DevOps
        </text>
      </g>

      {/* European Toll Gate Arch */}
      <g>
        <path d="M 218 314 L 220 206 L 470 204 L 472 318" stroke={INK} strokeWidth={2.6} fill="none" />
        <path d="M 196 206 L 494 204 L 494 174 L 196 176 Z" stroke={DKV_BLUE} strokeWidth={2.4} fill="rgba(239, 138, 0, 0.16)" />
        <text x="345" y="195" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="13.5" fontWeight="700" fill={DKV_BLUE}>
          Toll Platform · 50+ EU Countries · ~€20B
        </text>

        <g className={styles.truckAnim}>
          <path d="M 268 302 L 268 256 L 368 256 L 368 302 Z" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
          <path d="M 368 270 L 400 270 L 406 302 L 368 302 Z" stroke={DKV_BLUE} strokeWidth={2.3} fill="rgba(239, 138, 0, 0.35)" />
          <path d="M 374 275 L 392 275 L 395 288 L 374 288 Z" stroke={INK} strokeWidth={1.6} fill="#ffffff" />
          <circle cx="294" cy="306" r="10.5" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
          <circle cx="386" cy="306" r="10.5" stroke={INK} strokeWidth={2.3} fill="#ffffff" />
          <text x="318" y="284" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700" fill={INK}>
            0s rollout
          </text>
        </g>
      </g>

      {/* Right side: Aston Univ. Purple Cap + OPEN STIFF DEGREE DIPLOMA (펼쳐진 뻣뻣한 졸업장!) + AI Security Padlock */}
      <g>
        {/* Purple graduation cap */}
        <g className={styles.moonAnim}>
          <path d="M 544 134 L 614 108 L 684 134 L 614 158 Z" stroke={ASTON_PURPLE} strokeWidth={2.5} fill="rgba(109, 40, 217, 0.16)" />
          <path d="M 570 145 L 572 174 Q 614 188 656 174 L 658 145" stroke={ASTON_PURPLE} strokeWidth={2.2} fill="#ffffff" />
          <path d="M 680 136 L 688 170" stroke={MOON_YELLOW} strokeWidth={2.4} />
          <circle cx="688" cy="174" r="4.2" fill={MOON_YELLOW} stroke="none" />
        </g>

        {/* OPEN STIFF UNIVERSITY DIPLOMA CERTIFICATE (펼쳐서 보는 뻣뻣한 졸업장!) */}
        <g transform="rotate(4 770 156)">
          {/* Outer stiff cover / folder board */}
          <path d="M 716 106 L 826 104 L 828 206 L 714 208 Z" stroke={ASTON_PURPLE} strokeWidth={2.4} fill="#fffef9" />
          {/* Inner decorative diploma frame */}
          <path d="M 724 114 L 818 112 L 820 198 L 722 200 Z" stroke={ASTON_PURPLE} strokeWidth={1.2} strokeDasharray="3 3" data-dash="3 3" fill="none" />
          {/* Diploma heading & neat scribbles */}
          <text x="771" y="133" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="13.5" fontWeight="700" fill={ASTON_PURPLE}>
            DIPLOMA
          </text>
          <text x="771" y="149" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700" fill={INK}>
            M.Sc. CyberSec
          </text>
          <path d="M 736 161 L 806 160 M 740 171 L 788 170 M 740 181 L 774 180" stroke={INK} strokeWidth={1.3} opacity={0.6} />
          {/* Gold & purple wax seal with hanging ribbons at bottom-right corner */}
          <circle cx="798" cy="182" r="9" stroke={ASTON_PURPLE} strokeWidth={1.6} fill="rgba(234, 179, 8, 0.52)" />
          <path d="M 794 190 L 790 202 M 802 190 L 806 202" stroke={ASTON_PURPLE} strokeWidth={2.1} fill="none" />
        </g>

        {/* Double-walled AI Security padlock */}
        <path d="M 612 246 L 612 232 C 612 214, 656 214, 656 232 L 656 246" stroke={INK} strokeWidth={2.6} fill="none" />
        <path d="M 620 246 L 620 234 C 620 223, 648 223, 648 234 L 648 246" stroke={INK} strokeWidth={1.8} fill="none" />
        <path d="M 596 246 L 672 245 L 674 304 L 594 305 Z" stroke={INK} strokeWidth={2.6} fill="rgba(109, 40, 217, 0.08)" />
        <text x="634" y="274" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13.5" fontWeight="700" fill={ASTON_PURPLE}>
          AI SEC
        </text>
        <circle cx="634" cy="287" r="3" fill={INK} stroke="none" />
        <path d="M 634 290 L 634 297" stroke={INK} strokeWidth={2.1} />

        {/* Twinkling yellow stars */}
        <g stroke={MOON_YELLOW} strokeWidth={2.2} fill="none">
          <path className={styles.starA} d="M 530 106 L 530 122 M 522 114 L 538 114" />
          <path className={styles.starB} d="M 728 258 L 728 272 M 721 265 L 735 265" />
        </g>

        <text x="668" y="376" textAnchor="middle" fontFamily="var(--font-hand), cursive" fontSize="15" fontWeight="700" fill={ASTON_PURPLE}>
          M.Sc. Cybersecurity · Aston Univ.
        </text>
      </g>
    </g>
  );
}
