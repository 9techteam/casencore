export type BuildReel = {
  id: string;
  title: string;
  tag: string;
  badge: string;
  poster: string;
  posterAlt: string;
  /** Drop a vertical 9:16 .mp4/.webm in /public/reels/ and set its path here (e.g. '/reels/am5-gaming.mp4'). */
  videoSrc?: string;
  duration: string;
  buildSlug: string;
  highlights: readonly string[];
  assemblyNotes: string;
};

export const assemblyStandards = [
  {
    title: 'Transparent sourcing & warranty',
    description: 'Every quote lists exact component models, condition (new sealed or verified value option), and applicable warranty upfront.',
  },
  {
    title: 'Clean cable management',
    description: 'Power and fan cables are routed cleanly behind the motherboard tray for better airflow and easy future upgrades.',
  },
  {
    title: 'Stress-tested before handoff',
    description: 'We verify BIOS settings, fan curves, and load temperatures—and share a short test video before dispatch.',
  },
  {
    title: 'Free delivery & installation',
    description: 'Complimentary delivery and full on-site setup for homes, offices, studios, and educational institutes—plug in and start working.',
  },
] as const;

export const buildReels: readonly BuildReel[] = [
  {
    id: 'reel-am5-gaming',
    title: 'AM5 1440p Gaming Tower',
    tag: 'Gaming Reel',
    badge: 'Stress-tested • 68°C max GPU',
    poster: '/studio/gaming.webp',
    posterAlt: 'Black glass gaming tower with blue fan lighting',
    duration: '0:28',
    buildSlug: 'am5-gaming-rig',
    highlights: [
      'Ryzen 5 7600 (AM5)',
      'GeForce RTX 4060 8 GB',
      '32 GB DDR5-6000 EXPO',
      'NZXT H5 Flow RGB',
    ],
    assemblyNotes: 'Sample reel slot: EXPO profile enabled, front-to-back airflow verified, and 30-minute gaming stability check completed.',
  },
  {
    id: 'reel-creative-workstation',
    title: 'Editing & 3D Studio Rig',
    tag: 'Workstation Reel',
    badge: 'Burn-in & thermal checked',
    poster: '/studio/workstation.webp',
    posterAlt: 'Satin black workstation tower under studio lighting',
    duration: '0:34',
    buildSlug: 'editing-3d-workstation',
    highlights: [
      'Ryzen 5 7600 + B650M Wi-Fi',
      'Samsung 990 PRO 1 TB NVMe',
      'RTX 4060 CUDA Acceleration',
      'Corsair 4000D Airflow',
    ],
    assemblyNotes: 'Sample reel slot: Clean matte cable routing, PCIe 4.0 NVMe speed verified, and sustained render load checked.',
  },
  {
    id: 'reel-dev-stealth',
    title: 'Silent Developer Machine',
    tag: 'Stealth Build Reel',
    badge: 'Low-noise fan curve tuned',
    poster: '/builds/development.webp',
    posterAlt: 'Quiet developer workstation setup',
    duration: '0:22',
    buildSlug: 'developer-workstation',
    highlights: [
      'Ryzen 5 7600 (Integrated GPU)',
      '32 GB DDR5 Memory',
      '750 W ATX 3.1 PSU Headroom',
      'Fractal Pop Air Solid',
    ],
    assemblyNotes: 'Sample reel slot: Solid steel panels for whisper-quiet operation with full PSU headroom ready for a future GPU.',
  },
  {
    id: 'reel-gpu-upgrade',
    title: 'Clean GPU & PSU Upgrade',
    tag: 'Upgrade Reel',
    badge: 'Clearance & power verified',
    poster: '/studio/graphics.webp',
    posterAlt: 'Triple fan graphics card under blue studio lighting',
    duration: '0:19',
    buildSlug: 'am4-value-gaming',
    highlights: [
      'RTX 4060 Ventus 2X',
      'Corsair RM750e ATX 3.1',
      'Clean 8-pin PCIe routing',
      'Before & after thermal check',
    ],
    assemblyNotes: 'Sample reel slot: Customer upgrade verified for case clearance, PSU wattage, and clean power cable routing.',
  },
];
