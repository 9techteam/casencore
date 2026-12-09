import { checkCompatibility, partList, type Selection } from '../pc-builder/compatibility';
import { steps } from '../pc-builder/compatibility';

export const workloads = {
  gaming: { label: 'Gaming', description: 'Balanced GPU and CPU pairings for smooth frame rates.' },
  creative: { label: 'Editing & 3D', description: 'DDR5 memory, fast NVMe storage, and CUDA GPU support.' },
  development: { label: 'Development', description: 'Multi-core throughput, 32 GB RAM, and quiet airflow.' },
  office: { label: 'Home & Office', description: 'Reliable daily systems with room for future expansion.' },
} as const;

export type Workload = keyof typeof workloads;

export type ExampleBuild = {
  slug: string;
  title: string;
  workload: Workload;
  image: string;
  imageAlt: string;
  summary: string;
  targetUse: string;
  priorities: string;
  consultationTip: string;
  selection: Selection;
};

export const exampleBuilds: readonly ExampleBuild[] = [
  {
    slug: 'am5-gaming-rig',
    title: 'AM5 Gaming & 1440p Ready Rig',
    workload: 'gaming',
    image: '/builds/gaming.webp',
    imageAlt: 'Black glass gaming PC with blue airflow fans',
    summary: 'Built on the AM5 platform with DDR5-6000 memory and an RTX 4060 for high-refresh 1080p and tuned 1440p gaming.',
    targetUse: 'Competitive shooters, modern AAA titles, and streaming',
    priorities: 'AM5 upgrade path, DDR5 EXPO memory, mesh airflow',
    consultationTip: 'We can adjust the graphics card, storage capacity, or case lighting based on your monitor refresh rate and budget.',
    selection: {
      case: 'nzxt-h5-flow-rgb-2024-black',
      processor: 'amd-ryzen-5-7600',
      motherboard: 'msi-pro-b650m-a-wifi',
      memory: 'corsair-vengeance-cmk32gx5m2b6000z30',
      storage: 'samsung-990-pro-1tb',
      'graphics-card': 'msi-rtx-4060-ventus-2x-black-8g-oc',
      'power-supply': 'corsair-rm750e-2025',
    },
  },
  {
    slug: 'am4-value-gaming',
    title: 'AM4 Value Gaming Rig',
    workload: 'gaming',
    image: '/studio/gaming.webp',
    imageAlt: 'Black gaming tower under studio lighting',
    summary: 'A practical AM4 and DDR4 gaming configuration pairing the Ryzen 5 5600 with an RTX 4060 and four included D-RGB fans.',
    targetUse: '1080p high-settings gaming and everyday multitasking',
    priorities: 'Value-focused AM4 platform, 32 GB DDR4, strong case airflow',
    consultationTip: 'Great when you want maximum graphics performance per rupee or want to reuse existing DDR4 components.',
    selection: {
      case: 'phanteks-xt-pro-ultra-black',
      processor: 'amd-ryzen-5-5600',
      motherboard: 'msi-b550m-pro-vdh-wifi',
      memory: 'corsair-vengeance-lpx-cmk32gx4m2e3200c16',
      storage: 'samsung-990-pro-1tb',
      'graphics-card': 'msi-rtx-4060-ventus-2x-black-8g-oc',
      'power-supply': 'corsair-rm750e-2025',
    },
  },
  {
    slug: 'editing-3d-workstation',
    title: 'Editing & 3D Workstation',
    workload: 'creative',
    image: '/builds/creative.webp',
    imageAlt: 'Creative workstation setup with monitor and desktop tower',
    summary: 'Configured for video timelines, motion graphics, and 3D viewports with 32 GB DDR5, a fast PCIe 4.0 NVMe SSD, and NVIDIA CUDA support.',
    targetUse: 'Premiere Pro, DaVinci Resolve, After Effects, and Blender',
    priorities: 'Fast scratch storage, 32 GB DDR5, 750 W ATX 3.1 PSU headroom',
    consultationTip: 'Ask us about adding a second NVMe scratch drive or scaling up GPU VRAM for heavy 4K/8K timelines.',
    selection: {
      case: 'corsair-4000d-airflow-black',
      processor: 'amd-ryzen-5-7600',
      motherboard: 'msi-pro-b650m-a-wifi',
      memory: 'corsair-vengeance-cmk32gx5m2b6000z30',
      storage: 'samsung-990-pro-1tb',
      'graphics-card': 'msi-rtx-4060-ventus-2x-black-8g-oc',
      'power-supply': 'corsair-rm750e-2025',
    },
  },
  {
    slug: 'developer-workstation',
    title: 'Quiet Developer Workstation',
    workload: 'development',
    image: '/builds/development.webp',
    imageAlt: 'Developer desk setup with dark desktop PC',
    summary: 'A clean, solid-panel system with 32 GB DDR5, fast PCIe 4.0 storage, Wi-Fi 6E, and integrated graphics—ready to add a GPU later if needed.',
    targetUse: 'Code compilation, Docker containers, local databases, and VMs',
    priorities: '32 GB DDR5 memory, quiet steel case, 750 W upgrade headroom',
    consultationTip: 'No dedicated GPU keeps noise and cost down for coding, while the 750 W PSU leaves plenty of room for future AI or GPU work.',
    selection: {
      case: 'fractal-design-pop-air-black-solid',
      processor: 'amd-ryzen-5-7600',
      motherboard: 'msi-pro-b650m-a-wifi',
      memory: 'corsair-vengeance-cmk32gx5m2b6000z30',
      storage: 'samsung-990-pro-1tb',
      'graphics-card': null,
      'power-supply': 'corsair-rm750e-2025',
    },
  },
  {
    slug: 'quiet-office-pc',
    title: 'Quiet Office & Study PC',
    workload: 'office',
    image: '/builds/office.webp',
    imageAlt: 'Minimalist office desk with quiet desktop tower',
    summary: 'A dependable, understated AM5 desktop with built-in Wi-Fi 6E, HDMI/DisplayPort output, and solid steel side panels for focused workspaces.',
    targetUse: 'Office suites, browser-heavy workflows, meetings, and accounting',
    priorities: 'Low noise, long-term AM5 reliability, clean non-RGB chassis',
    consultationTip: 'Available as single setups or standardized multi-PC office rollouts. Ask us to tailor RAM or storage per role.',
    selection: {
      case: 'fractal-design-pop-air-black-solid',
      processor: 'amd-ryzen-5-7600',
      motherboard: 'msi-pro-b650m-a-wifi',
      memory: 'corsair-vengeance-cmk32gx5m2b6000z30',
      storage: 'samsung-990-pro-1tb',
      'graphics-card': null,
      'power-supply': 'corsair-rm750e-2025',
    },
  },
];

export function buildQueryParams(selection: Selection, includeNoneGpu = false) {
  const params = new URLSearchParams();
  for (const { category } of steps) {
    const value = selection[category];
    if (value) params.set(category, value);
    else if (includeNoneGpu && category === 'graphics-card' && value === null) params.set(category, 'none');
  }
  return params.toString();
}

export function resolveBuildDetails(build: ExampleBuild) {
  const parts = partList(build.selection);
  const findings = checkCompatibility(build.selection);
  const conflicts = findings.filter((item) => item.severity === 'conflict');
  const reviews = findings.filter((item) => item.severity === 'review');
  return { parts, conflicts, reviews };
}
