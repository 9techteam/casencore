export const categories = {
  'graphics-card': { name: 'Graphics cards', image: '/components/graphics-card.webp' },
  processor: { name: 'Processors', image: '/components/processor.webp' },
  motherboard: { name: 'Motherboards', image: '/components/motherboard.webp' },
  memory: { name: 'Memory', image: '/components/memory.webp' },
  storage: { name: 'Storage', image: '/components/storage.webp' },
  'power-supply': { name: 'Power supplies', image: '/components/power-supply.webp' },
  case: { name: 'PC cases', image: '/studio/gaming.webp' },
} as const;

export type Category = keyof typeof categories;

type MemoryType = 'DDR4' | 'DDR5';
type Socket = 'AM4' | 'AM5';
type BoardFormat = 'ATX' | 'Micro ATX' | 'Mini ITX';
type PowerFormat = 'ATX' | 'SFX';
type GraphicsConnector = '8-pin PCIe' | '12V-2x6';
type Compatibility = {
  processor: { socket: Socket; memory: MemoryType; integratedGraphics: boolean };
  motherboard: { socket: Socket; memory: MemoryType; format: BoardFormat; hasDisplayOutput: boolean; nvmeLengths: readonly number[] };
  memory: { memory: MemoryType; intelOptimized?: boolean };
  storage: { nvmeLength: number };
  'graphics-card': { length: number; recommendedWatts: number; connector: GraphicsConnector };
  'power-supply': { watts: number; format: PowerFormat; length: number; connectors: readonly GraphicsConnector[] };
  case: { boardFormats: readonly BoardFormat[]; maxGpuLength: number; psuFormat: PowerFormat; maxPsuLength: number };
};

type ProductOverview = {
  slug: string;
  name: string;
  brand: string;
  description: string;
  specs: ReadonlyArray<readonly [label: string, value: string]>;
  technicalSpecs: ReadonlyArray<readonly [label: string, value: string]>;
  compatibilityNotes: readonly string[];
  manufacturerUrl: string;
};

export type Product = {
  [K in Category]: ProductOverview & { category: K; compatibility: Compatibility[K] };
}[Category];

export const products: readonly Product[] = [
  {
    slug: 'msi-rtx-4060-ventus-2x-black-8g-oc',
    name: 'GeForce RTX 4060 Ventus 2X Black 8G OC',
    brand: 'MSI',
    category: 'graphics-card',
    compatibility: { length: 199, recommendedWatts: 550, connector: '8-pin PCIe' },
    description: 'A compact dual-fan GeForce RTX 4060 for a gaming PC or a graphics upgrade. This is the MSI Ventus 2X Black OC model.',
    specs: [['Memory', '8 GB GDDR6'], ['Card length', '199 mm'], ['Recommended PSU', '550 W']],
    technicalSpecs: [
      ['Graphics processor', 'NVIDIA GeForce RTX 4060'], ['CUDA cores', '3,072'],
      ['Boost clock', '2,490 MHz'], ['Memory bus', '128-bit'],
      ['Interface', 'PCIe 4.0 ×8'], ['Outputs', '3 × DisplayPort 1.4a, 1 × HDMI 2.1a'],
      ['Card dimensions', '199 × 120 × 41 mm'], ['Power connector', '1 × 8-pin PCIe'],
    ],
    compatibilityNotes: [
      'Check case clearance for the full card dimensions, including room for the power cable and any front radiator.',
      'Use a motherboard with a suitable physical PCIe graphics slot. MSI recommends a 550 W power supply with an 8-pin PCIe connector.',
    ],
    manufacturerUrl: 'https://www.msi.com/Graphics-Card/GeForce-RTX-4060-VENTUS-2X-BLACK-8G-OC/Specification',
  },
  {
    slug: 'amd-ryzen-5-7600',
    name: 'Ryzen 5 7600',
    brand: 'AMD',
    category: 'processor',
    compatibility: { socket: 'AM5', memory: 'DDR5', integratedGraphics: true },
    description: 'A six-core Zen 4 desktop processor for the AM5 platform, with integrated Radeon graphics for basic display output.',
    specs: [['Socket', 'AM5'], ['Cores / threads', '6 / 12'], ['Max boost', '5.1 GHz']],
    technicalSpecs: [
      ['Architecture', 'Zen 4'], ['Base clock', '3.8 GHz'], ['L3 cache', '32 MB'],
      ['Default TDP', '65 W'], ['Memory type', 'DDR5 UDIMM'], ['PCIe version', 'PCIe 5.0'],
      ['Integrated graphics', 'AMD Radeon Graphics'], ['Boxed cooler', 'AMD Wraith Stealth'],
      ['Boxed product ID', '100-100001015BOX'],
    ],
    compatibilityNotes: [
      'Use an AM5 motherboard and check the board’s CPU support list for the required BIOS version.',
      'Use DDR5 desktop memory. Confirm which memory speeds your board and the number of installed modules support.',
    ],
    manufacturerUrl: 'https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600.html',
  },
  {
    slug: 'amd-ryzen-5-5600',
    name: 'Ryzen 5 5600',
    brand: 'AMD',
    category: 'processor',
    compatibility: { socket: 'AM4', memory: 'DDR4', integratedGraphics: false },
    description: 'A six-core Zen 3 desktop processor for AM4 and DDR4 systems. A separate graphics card is required for display output.',
    specs: [['Socket', 'AM4'], ['Cores / threads', '6 / 12'], ['Max boost', '4.4 GHz']],
    technicalSpecs: [['Architecture', 'Zen 3'], ['Base clock', '3.5 GHz'], ['L3 cache', '32 MB'], ['Default TDP', '65 W'], ['Memory type', 'DDR4 UDIMM'], ['Boxed cooler', 'AMD Wraith Stealth']],
    compatibilityNotes: ['Check the AM4 motherboard’s CPU support list and BIOS version.', 'Use a discrete graphics card and connect the monitor directly to it.'],
    manufacturerUrl: 'https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/ryzen-5000-series/amd-ryzen-5-5600.html#specs',
  },
  {
    slug: 'msi-pro-b650m-a-wifi',
    name: 'PRO B650M-A WiFi',
    brand: 'MSI',
    category: 'motherboard',
    compatibility: { socket: 'AM5', memory: 'DDR5', format: 'Micro ATX', hasDisplayOutput: true, nvmeLengths: [60, 80] },
    description: 'A Micro ATX AM5 motherboard with DDR5 memory support, two M.2 sockets, and built-in network connectivity.',
    specs: [['Socket / chipset', 'AM5 / B650'], ['Memory', '4 × DDR5'], ['Form factor', 'Micro ATX']],
    technicalSpecs: [
      ['Board dimensions', '243.84 × 243.84 mm'], ['Memory slots', '4 × DDR5 UDIMM'],
      ['Storage connections', '2 × M.2 PCIe 4.0 ×4, 4 × SATA 6 Gb/s'],
      ['Wired networking', '2.5 Gb Ethernet'], ['Wireless networking', 'Wi-Fi 6E'],
      ['Display outputs', 'HDMI and DisplayPort (requires CPU graphics)'],
      ['Front USB-C header', '1 × USB 10 Gb/s'],
    ],
    compatibilityNotes: [
      'Choose an AM5 CPU supported by the board’s BIOS and a case that accepts Micro ATX boards.',
      'Check the memory support list for the exact kit. MSI notes that the second M.2 socket is unavailable with Ryzen 8500 or 8300 series CPUs.',
    ],
    manufacturerUrl: 'https://www.msi.com/Motherboard/PRO-B650M-A-WIFI/Specification',
  },
  {
    slug: 'msi-b550m-pro-vdh-wifi',
    name: 'B550M PRO-VDH WiFi',
    brand: 'MSI',
    category: 'motherboard',
    compatibility: { socket: 'AM4', memory: 'DDR4', format: 'Micro ATX', hasDisplayOutput: true, nvmeLengths: [42, 60, 80] },
    description: 'A Micro ATX B550 motherboard for AM4 processors, with DDR4 memory slots and support for M.2 NVMe drives.',
    specs: [['Socket / chipset', 'AM4 / B550'], ['Memory', '4 × DDR4'], ['Form factor', 'Micro ATX']],
    technicalSpecs: [['Memory capacity', 'Up to 128 GB'], ['Storage connections', '2 × M.2, 4 × SATA 6 Gb/s'], ['Main GPU slot', 'PCIe ×16 (generation depends on CPU)'], ['Display outputs', 'HDMI, DisplayPort, VGA (requires CPU graphics)']],
    compatibilityNotes: ['Check the CPU support list and BIOS version for the exact Ryzen model.', 'Use DDR4 memory and check the manual for M.2 slot support and bandwidth.'],
    manufacturerUrl: 'https://www.msi.com/Motherboard/B550M-PRO-VDH-WIFI/Specification',
  },
  {
    slug: 'corsair-vengeance-cmk32gx5m2b5600c36',
    name: 'Vengeance 32 GB DDR5 5600',
    brand: 'Corsair',
    category: 'memory',
    compatibility: { memory: 'DDR5', intelOptimized: true },
    description: 'A matched pair of black DDR5 desktop modules with an Intel XMP profile for the rated 5600 MT/s speed.',
    specs: [['Capacity', '2 × 16 GB'], ['Rated speed', '5600 MT/s'], ['CAS latency', 'CL36']],
    technicalSpecs: [
      ['Part number', 'CMK32GX5M2B5600C36'], ['Memory format', '288-pin DDR5 UDIMM'],
      ['Tested voltage', '1.25 V'], ['Default SPD speed', '4800 MT/s'],
      ['Default SPD voltage', '1.1 V'], ['Performance profile', 'Intel XMP'],
      ['Heat spreader', 'Black aluminium'],
    ],
    compatibilityNotes: [
      'Check the exact part number against the motherboard memory support list. Corsair lists this variant for Intel DDR5 platforms.',
      'The rated speed depends on the CPU and motherboard and may require enabling XMP in the BIOS. Use the two supplied modules as one kit.',
    ],
    manufacturerUrl: 'https://www.corsair.com/ww/en/p/memory/cmk32gx5m2b5600c36/vengeance-32gb-2x16gb-ddr5-dram-5600mhz-c36-memory-kit-black-cmk32gx5m2b5600c36',
  },
  {
    slug: 'corsair-vengeance-lpx-cmk32gx4m2e3200c16',
    name: 'Vengeance LPX 32 GB DDR4 3200',
    brand: 'Corsair',
    category: 'memory',
    compatibility: { memory: 'DDR4' },
    description: 'A matched pair of low-profile DDR4 desktop modules with an XMP 2.0 profile.',
    specs: [['Capacity', '2 × 16 GB'], ['Rated speed', '3200 MT/s'], ['CAS latency', 'CL16']],
    technicalSpecs: [['Part number', 'CMK32GX4M2E3200C16'], ['Memory format', 'DDR4 UDIMM'], ['Performance profile', 'XMP 2.0'], ['Heat spreader', 'Black aluminium']],
    compatibilityNotes: ['Check the motherboard’s memory support list for this exact kit.', 'Rated speed requires platform support and may need a memory profile enabled in the BIOS.'],
    manufacturerUrl: 'https://www.corsair.com/us/en/p/memory/cmk32gx4m2e3200c16/vengeancea-lpx-32gb-2-x-16gb-ddr4-dram-3200mhz-c16-memory-kit-black-cmk32gx4m2e3200c16',
  },
  {
    slug: 'corsair-vengeance-cmk32gx5m2b6000z30',
    name: 'Vengeance 32 GB DDR5 6000 EXPO',
    brand: 'Corsair',
    category: 'memory',
    compatibility: { memory: 'DDR5' },
    description: 'A 32 GB DDR5 desktop kit with an AMD EXPO profile and two matched modules.',
    specs: [['Capacity', '2 × 16 GB'], ['Rated speed', '6000 MT/s'], ['CAS latency', 'CL30']],
    technicalSpecs: [['Part number', 'CMK32GX5M2B6000Z30'], ['Memory format', 'DDR5 UDIMM'], ['Performance profiles', 'AMD EXPO and Intel XMP']],
    compatibilityNotes: ['Check the exact SKU against the motherboard memory support list.', '6000 MT/s is a profile speed and depends on the CPU, motherboard, and BIOS settings.'],
    manufacturerUrl: 'https://www.corsair.com/ww/en/p/memory/cmk32gx5m2b6000z30/vengeance-32gb-2x16gb-ddr5-dram-6000mt-s-cl30-amd-expo-memory-black-cmk32gx5m2b6000z30',
  },
  {
    slug: 'samsung-990-pro-1tb',
    name: '990 PRO 1 TB',
    brand: 'Samsung',
    category: 'storage',
    compatibility: { nvmeLength: 80 },
    description: 'A 1 TB Samsung 990 PRO NVMe drive in the M.2 2280 form factor. This listing is for the version without the factory heatsink.',
    specs: [['Form factor', 'M.2 2280'], ['Interface', 'PCIe 4.0 ×4'], ['Protocol', 'NVMe 2.0']],
    technicalSpecs: [
      ['Model family', 'MZ-V9P1T0'], ['Capacity', '1 TB'], ['Flash memory', 'Samsung V-NAND TLC'],
      ['DRAM cache', '1 GB LPDDR4'], ['Sequential read', 'Up to 7,450 MB/s'],
      ['Sequential write', 'Up to 6,900 MB/s'],
    ],
    compatibilityNotes: [
      'Check that the motherboard supports 2280-length PCIe NVMe drives in the intended M.2 socket.',
      'It can run in a compatible PCIe 3.0 slot at lower speeds. Check the motherboard manual for any shared lanes or socket restrictions.',
    ],
    manufacturerUrl: 'https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_990_PRO_Datasheet_Rev.1.0_10129514049640.pdf#page=3',
  },
  {
    slug: 'corsair-rm750e-2025',
    name: 'RM750e (2025)',
    brand: 'Corsair',
    category: 'power-supply',
    compatibility: { watts: 750, format: 'ATX', length: 140, connectors: ['8-pin PCIe', '12V-2x6'] },
    description: 'A 750 W fully modular desktop power supply from Corsair’s 2025 RMe range, with a dedicated 12V-2x6 cable.',
    specs: [['Output', '750 W'], ['Standard', 'ATX 3.1'], ['Cabling', 'Fully modular']],
    technicalSpecs: [
      ['Model family', 'CP-9020295'], ['Efficiency rating', 'Cybenetics Gold'],
      ['PCIe compliance', 'PCIe 5.1'], ['Native GPU cable', '12V-2x6'],
    ],
    compatibilityNotes: [
      'Check that the case supports an ATX power supply and leaves room for the cable bends.',
      'Match the GPU’s power requirement and connector type. Use the cables supplied with this PSU or cables Corsair explicitly approves for it.',
    ],
    manufacturerUrl: 'https://www.corsair.com/eu/en/p/psu/cp-9020295-eu/rme-series-rm750e-fully-modular-low-noise-atx-power-supply-cp-9020295-eu',
  },
  {
    slug: 'fractal-design-pop-air-black-solid',
    name: 'Pop Air Black Solid',
    brand: 'Fractal Design',
    category: 'case',
    compatibility: { boardFormats: ['ATX', 'Micro ATX', 'Mini ITX'], maxGpuLength: 405, psuFormat: 'ATX', maxPsuLength: 170 },
    description: 'A black mesh-front desktop case with solid steel side panels and support for ATX, Micro ATX, and Mini ITX boards.',
    specs: [['Motherboards', 'ATX / Micro ATX / Mini ITX'], ['GPU clearance', 'Up to 405 mm'], ['PSU format', 'ATX']],
    technicalSpecs: [
      ['Part number', 'FD-C-POA1A-01'], ['Case dimensions', '473.5 × 215 × 454 mm'],
      ['CPU cooler clearance', '170 mm'], ['Maximum PSU length', '170 mm'],
      ['Included fans', '3 × 120 mm'], ['Front radiator support', 'Up to 280 mm'],
      ['Top radiator support', 'Up to 240 mm'], ['Expansion slots', '7'],
    ],
    compatibilityNotes: [
      'Check the board form factor and the cooler height. Measure GPU space with the front cooling hardware in place.',
      'The standard front ports include two USB-A ports. A front USB-C cable is an optional accessory.',
    ],
    manufacturerUrl: 'https://www.fractal-design.com/products/cases/pop-series/pop-air/pop-air-black-solid/',
  },
  {
    slug: 'nzxt-h5-flow-rgb-2024-black',
    name: 'H5 Flow RGB (2024) Black',
    brand: 'NZXT',
    category: 'case',
    compatibility: { boardFormats: ['ATX', 'Micro ATX', 'Mini ITX'], maxGpuLength: 410, psuFormat: 'ATX', maxPsuLength: 200 },
    description: 'An airflow-focused gaming mid-tower with a tinted glass side panel and RGB front cooling.',
    specs: [['Motherboards', 'ATX / Micro ATX / Mini ITX'], ['GPU clearance', 'Up to 410 mm'], ['Cooling', 'RGB front assembly and rear fan']],
    technicalSpecs: [['Part number', 'CC-H52FB-R1'], ['Case dimensions', '430 × 225 × 465 mm'], ['CPU cooler clearance', '170 mm'], ['Maximum PSU length', '200 mm'], ['Front radiator', 'Up to 360 mm']],
    compatibilityNotes: ['Measure available GPU space with the front radiator and fans installed.', 'Check memory clearance for a 280 mm top radiator.'],
    manufacturerUrl: 'https://support.nzxt.com/hc/en-us/articles/40225168535451-H5-Flow-2024-Specs',
  },
  {
    slug: 'phanteks-xt-pro-ultra-black',
    name: 'XT Pro Ultra Black',
    brand: 'Phanteks',
    category: 'case',
    compatibility: { boardFormats: ['ATX', 'Micro ATX', 'Mini ITX'], maxGpuLength: 415, psuFormat: 'ATX', maxPsuLength: 270 },
    description: 'A mesh-front gaming mid-tower with a tempered glass side panel and four included D-RGB fans.',
    specs: [['Motherboards', 'ATX / Micro ATX / Mini ITX'], ['GPU clearance', 'Up to 415 mm'], ['Included fans', '4 × 140 mm D-RGB']],
    technicalSpecs: [['Part number', 'PH-XT523P1_DBK01'], ['Case dimensions', '450 × 230 × 500 mm'], ['CPU cooler clearance', '184 mm'], ['Maximum PSU length', '270 mm'], ['Top radiator', 'Up to 360 mm']],
    compatibilityNotes: ['Check GPU width and clearance for the power plug.', 'Verify radiator thickness and motherboard clearance for the top mount.'],
    manufacturerUrl: 'https://phanteks.com/product/xt-pro-ultra-black/',
  },
  {
    slug: 'corsair-4000d-airflow-black',
    name: '4000D Airflow Black',
    brand: 'Corsair',
    category: 'case',
    compatibility: { boardFormats: ['ATX', 'Micro ATX', 'Mini ITX'], maxGpuLength: 360, psuFormat: 'ATX', maxPsuLength: 220 },
    description: 'A tempered glass gaming mid-tower with a ventilated front panel and two included 120 mm fans.',
    specs: [['Motherboards', 'ATX / Micro ATX / Mini ITX'], ['GPU clearance', 'Up to 360 mm'], ['Included fans', '2 × 120 mm']],
    technicalSpecs: [['Part number', 'CC-9011200-WW'], ['Case dimensions', '453 × 230 × 466 mm'], ['CPU cooler clearance', '170 mm'], ['Maximum PSU length', '220 mm'], ['Front radiator', 'Up to 360 mm']],
    compatibilityNotes: ['Check graphics card clearance with front cooling installed.', 'Check the drive cage position and leave room for modular power cables.'],
    manufacturerUrl: 'https://assets.corsair.com/image/upload/v1684779868/corsairmedia/sys_master/productcontent/WW_4000D_4000D_Airflow_QSG_AB.pdf#page=3',
  },
];

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
