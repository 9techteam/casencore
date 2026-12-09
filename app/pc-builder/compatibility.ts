import { products, type Category, type Product } from '../products/catalog';

export const steps = [
  { category: 'case', label: 'Case', guide: 'Choose the case first. Its dimensions determine which components will fit.' },
  { category: 'processor', label: 'Processor', guide: 'Start with the processor. Its socket determines which motherboard you can use.' },
  { category: 'motherboard', label: 'Motherboard', guide: 'Match the processor socket and choose the board that connects your parts.' },
  { category: 'memory', label: 'Memory', guide: 'Choose a RAM kit that matches your processor and motherboard.' },
  { category: 'storage', label: 'Storage', guide: 'Choose a drive for your operating system, apps, games, and files.' },
  { category: 'graphics-card', label: 'Graphics card', guide: 'Select a dedicated GPU, or use integrated graphics if your processor and motherboard support it.' },
  { category: 'power-supply', label: 'Power supply', guide: 'Check the power supply’s wattage and graphics power connectors.' },
] as const;

export type Selection = Partial<Record<Category, string | null>>;
type Finding = { severity: 'conflict' | 'review'; message: string };

export function selectedPart<C extends Category>(selection: Selection, category: C) {
  return products.find((product): product is Extract<Product, { category: C }> =>
    product.category === category && product.slug === selection[category],
  );
}

export function partList(selection: Selection) {
  const hasIntegratedGraphics = selectedPart(selection, 'processor')?.compatibility.integratedGraphics;
  return steps.map(({ category, label }) => {
    const part = selectedPart(selection, category);
    const name = part
      ? `${part.brand} ${part.name}`
      : category === 'graphics-card' && hasIntegratedGraphics ? 'Integrated graphics planned' : 'Not selected';
    return { category, label, part, name };
  });
}

export function checkCompatibility(selection: Selection): Finding[] {
  const cpu = selectedPart(selection, 'processor')?.compatibility;
  const board = selectedPart(selection, 'motherboard')?.compatibility;
  const memory = selectedPart(selection, 'memory')?.compatibility;
  const storage = selectedPart(selection, 'storage')?.compatibility;
  const gpu = selectedPart(selection, 'graphics-card')?.compatibility;
  const psu = selectedPart(selection, 'power-supply')?.compatibility;
  const pcCase = selectedPart(selection, 'case')?.compatibility;
  const findings: Finding[] = [];

  if (cpu && board) {
    findings.push(cpu.socket === board.socket
      ? { severity: 'review', message: 'Confirm the installed BIOS supports the exact processor model.' }
      : { severity: 'conflict', message: `The processor uses ${cpu.socket}, but the motherboard has a ${board.socket} socket.` });
  }
  if (memory && (cpu || board)) {
    const matchingType = (!cpu || cpu.memory === memory.memory) && (!board || board.memory === memory.memory);
    if (!matchingType) {
      const requiredTypes = [...new Set([cpu?.memory, board?.memory].filter(Boolean))].join(' and ');
      findings.push({ severity: 'conflict', message: `The RAM kit is ${memory.memory}. The selected platform parts require ${requiredTypes}.` });
    } else if (board) {
      findings.push({ severity: 'review', message: memory.intelOptimized
        ? 'This RAM kit is listed for Intel platforms. Confirm the exact kit and supported speed on the selected AMD board.'
        : 'Check the motherboard memory support list for the exact kit and rated speed.' });
    }
  }
  if (storage && board && !board.nvmeLengths.includes(storage.nvmeLength)) {
    findings.push({ severity: 'conflict', message: `The motherboard does not list an NVMe slot for this ${storage.nvmeLength} mm drive.` });
  }
  if (cpu && !gpu && (!cpu.integratedGraphics || (board && !board.hasDisplayOutput))) {
    findings.push({ severity: 'conflict', message: 'Add a dedicated graphics card. The selected platform cannot provide integrated display output.' });
  }
  if (pcCase && board && !pcCase.boardFormats.includes(board.format)) {
    findings.push({ severity: 'conflict', message: `The case does not fit a ${board.format} motherboard.` });
  }
  if (pcCase && gpu && gpu.length > pcCase.maxGpuLength) {
    findings.push({ severity: 'conflict', message: `The graphics card is ${gpu.length} mm long; the case allows up to ${pcCase.maxGpuLength} mm.` });
  }
  if (psu && pcCase && (psu.format !== pcCase.psuFormat || psu.length > pcCase.maxPsuLength)) {
    findings.push({ severity: 'conflict', message: 'The power supply format or length exceeds the case specifications.' });
  }
  if (psu && gpu) {
    if (psu.watts < gpu.recommendedWatts) {
      findings.push({ severity: 'conflict', message: `The GPU manufacturer recommends ${gpu.recommendedWatts} W, above this ${psu.watts} W power supply.` });
    }
    if (!psu.connectors.includes(gpu.connector)) {
      findings.push({ severity: 'conflict', message: `The GPU requires a ${gpu.connector} connector that this power supply does not list.` });
    }
  }
  return findings;
}
