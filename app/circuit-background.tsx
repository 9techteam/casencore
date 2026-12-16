export function CircuitBackground() {
  return (
    <div className="circuit-bg" aria-hidden="true">
      <svg
        className="circuit-svg"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <radialGradient id="pcb-core-glow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#1b4d9e" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#0c2654" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#090b11" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pcb-pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#57b8fa" stopOpacity="0" />
            <stop offset="50%" stopColor="#57b8fa" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#40baf2" stopOpacity="0" />
          </linearGradient>
          <filter id="pcb-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="1600" height="1000" fill="url(#pcb-core-glow)" />

        {/* Central CPU Socket / Chipset Silhouette */}
        <g className="pcb-socket" stroke="#1d3561" strokeWidth="1.2">
          <rect x="705" y="405" width="190" height="190" rx="14" fill="#0b1222" fillOpacity="0.45" />
          <rect x="725" y="425" width="150" height="150" rx="8" strokeDasharray="6 6" />
          <rect x="752" y="452" width="96" height="96" rx="6" stroke="#2c5394" />
          {/* Socket pins top/bottom */}
          <path d="M740 405v-14M760 405v-14M780 405v-14M800 405v-14M820 405v-14M840 405v-14M860 405v-14" />
          <path d="M740 595v14M760 595v14M780 595v14M800 595v14M820 595v14M840 595v14M860 595v14" />
          {/* Socket pins left/right */}
          <path d="M705 440h-14M705 460h-14M705 480h-14M705 500h-14M705 520h-14M705 540h-14M705 560h-14" />
          <path d="M895 440h14M895 460h14M895 480h14M895 500h14M895 520h14M895 540h14M895 560h14" />
        </g>

        {/* Secondary Chipset / VRM / RAM Slot Outlines */}
        <g stroke="#182c52" strokeWidth="1.1">
          <rect x="970" y="390" width="22" height="220" rx="3" />
          <rect x="1006" y="390" width="22" height="220" rx="3" />
          <rect x="1042" y="390" width="22" height="220" rx="3" />
          <rect x="1078" y="390" width="22" height="220" rx="3" />
          <rect x="480" y="360" width="90" height="58" rx="6" />
          <rect x="480" y="582" width="120" height="44" rx="6" />
          <rect x="1180" y="650" width="110" height="72" rx="8" />
          <rect x="250" y="210" width="84" height="84" rx="8" />
        </g>

        {/* Static Motherboard Base Traces (45-degree PCB routing) */}
        <g className="pcb-traces-base" stroke="#182b4d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Top-left bus */}
          <path d="M691 440 H580 L520 380 H360 L292 312 V294" />
          <path d="M691 460 H560 L495 395 H320 L250 325 H80" />
          <path d="M740 391 V280 L670 210 H430 L350 130 H120" />
          <path d="M760 391 V260 L690 190 H460 L390 120 V0" />

          {/* Top-right bus */}
          <path d="M840 391 V280 L920 200 H1160 L1250 110 H1600" />
          <path d="M860 391 V305 L950 215 H1210 L1320 105 V0" />
          <path d="M909 440 H970" />
          <path d="M909 460 H970" />
          <path d="M1100 440 H1240 L1330 350 H1600" />
          <path d="M1100 480 H1280 L1380 380 H1600" />

          {/* Bottom-left bus */}
          <path d="M691 540 H580 L510 610 H360 L270 700 H0" />
          <path d="M691 560 H600 L535 625 H385 L285 725 V860 L215 930 V1000" />
          <path d="M740 609 V720 L660 800 H440 L360 880 H140" />
          <path d="M780 609 V750 L710 820 V1000" />

          {/* Bottom-right bus */}
          <path d="M820 609 V740 L900 820 H1120 L1210 910 H1600" />
          <path d="M860 609 V700 L940 780 H1160 L1235 722" />
          <path d="M909 540 H1140 L1230 630 V650" />
          <path d="M909 560 H1110 L1200 650" />
          <path d="M1290 686 H1420 L1500 766 H1600" />
        </g>

        {/* Animated Glowing Data Pulses */}
        <g className="pcb-pulses" filter="url(#pcb-glow)" strokeLinecap="round" strokeLinejoin="round">
          <path
            className="pcb-pulse pcb-pulse-1"
            d="M691 440 H580 L520 380 H360 L292 312 V294"
            stroke="#57b8fa"
            strokeWidth="2"
          />
          <path
            className="pcb-pulse pcb-pulse-2"
            d="M840 391 V280 L920 200 H1160 L1250 110 H1600"
            stroke="#40baf2"
            strokeWidth="2"
          />
          <path
            className="pcb-pulse pcb-pulse-3"
            d="M691 540 H580 L510 610 H360 L270 700 H0"
            stroke="#57b8fa"
            strokeWidth="2"
          />
          <path
            className="pcb-pulse pcb-pulse-4"
            d="M820 609 V740 L900 820 H1120 L1210 910 H1600"
            stroke="#508ff0"
            strokeWidth="2"
          />
          <path
            className="pcb-pulse pcb-pulse-5"
            d="M740 391 V280 L670 210 H430 L350 130 H120"
            stroke="#40baf2"
            strokeWidth="1.8"
          />
          <path
            className="pcb-pulse pcb-pulse-6"
            d="M1100 440 H1240 L1330 350 H1600"
            stroke="#57b8fa"
            strokeWidth="1.8"
          />
          <path
            className="pcb-pulse pcb-pulse-7"
            d="M740 609 V720 L660 800 H440 L360 880 H140"
            stroke="#508ff0"
            strokeWidth="1.8"
          />
          <path
            className="pcb-pulse pcb-pulse-8"
            d="M909 540 H1140 L1230 630 V650"
            stroke="#40baf2"
            strokeWidth="1.8"
          />
        </g>

        {/* Solder Vias / Nodes */}
        <g className="pcb-vias" fill="#090b11" stroke="#2c5394" strokeWidth="1.6">
          <circle cx="580" cy="440" r="4" />
          <circle cx="360" cy="380" r="4" />
          <circle cx="670" cy="210" r="4" />
          <circle cx="430" cy="210" r="4" />
          <circle cx="920" cy="200" r="4" />
          <circle cx="1160" cy="200" r="4" />
          <circle cx="1240" cy="440" r="4" />
          <circle cx="1330" cy="350" r="4" />
          <circle cx="510" cy="610" r="4" />
          <circle cx="270" cy="700" r="4" />
          <circle cx="660" cy="800" r="4" />
          <circle cx="900" cy="820" r="4" />
          <circle cx="1120" cy="820" r="4" />
          <circle cx="1140" cy="540" r="4" />
          <circle cx="1420" cy="686" r="4" />
        </g>

        {/* Pulsing Status LEDs / Nodes */}
        <g className="pcb-leds" fill="#57b8fa">
          <circle className="pcb-led pcb-led-1" cx="752" cy="452" r="3" />
          <circle className="pcb-led pcb-led-2" cx="848" cy="452" r="3" />
          <circle className="pcb-led pcb-led-3" cx="752" cy="548" r="3" />
          <circle className="pcb-led pcb-led-4" cx="848" cy="548" r="3" />
          <circle className="pcb-led pcb-led-2" cx="292" cy="294" r="3.5" />
          <circle className="pcb-led pcb-led-3" cx="1235" cy="722" r="3.5" />
          <circle className="pcb-led pcb-led-1" cx="120" cy="130" r="3" />
          <circle className="pcb-led pcb-led-4" cx="140" cy="880" r="3" />
        </g>
      </svg>
    </div>
  );
}
