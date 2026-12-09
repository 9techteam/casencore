import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { NextRequest } from 'next/server';
import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { checkCompatibility, partList, selectedPart, steps, type Selection } from '../compatibility';

const ink = rgb(0.06, 0.09, 0.15);
const muted = rgb(0.28, 0.34, 0.43);
const blue = rgb(0.04, 0.29, 0.66);
const pale = rgb(0.94, 0.96, 0.99);

function wrapText(text: string, font: PDFFont, size: number, width: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && font.widthOfTextAtSize(next, size) > width) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  return [...lines, line];
}

export async function GET(request: NextRequest) {
  const selection: Selection = {};
  for (const { category } of steps) {
    const values = request.nextUrl.searchParams.getAll(category);
    if (!values.length) continue;
    selection[category] = values[0];
    if (values.length > 1 || !selectedPart(selection, category)) {
      return new Response('Invalid part selection.', { status: 400 });
    }
  }

  const parts = partList(selection);
  if (!parts.some(({ part }) => part)) {
    return new Response('Choose at least one part to download your build.', { status: 400 });
  }

  const document = await PDFDocument.create();
  document.setTitle('CaseNCore PC Build Parts List');
  document.setAuthor('CaseNCore');
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const logo = await document.embedPng(await readFile(join(process.cwd(), 'cnc-logo.png')));
  const logoSize = logo.scaleToFit(118, 48);
  const margin = 48;
  const paper = [595.28, 841.89] as const;
  const width = paper[0] - margin * 2;

  function newPage() {
    const page = document.addPage([...paper]);
    page.drawImage(logo, { x: margin, y: paper[1] - margin - logoSize.height, ...logoSize });
    page.drawLine({ start: { x: margin, y: 63 }, end: { x: paper[0] - margin, y: 63 }, color: blue, thickness: 0.6 });
    page.drawText('CaseNCore / Custom PC consultation', { x: margin, y: 47, font: regular, size: 9, color: muted });
    page.drawText(String(document.getPageCount()), { x: paper[0] - margin - 8, y: 47, font: regular, size: 9, color: muted });
    return page;
  }

  let page = newPage();
  function text(line: string, x: number, y: number, size = 11, font = regular, color = ink) {
    page.drawText(line, { x, y, size, font, color });
  }

  text('Custom PC build', margin, 703, 34, bold);
  text('Parts list for a quote', margin, 676, 15, bold, blue);
  text('Sample catalog selections. Availability and final fit are confirmed during consultation.', margin, 654, 10, regular, muted);

  let cursor = 626;
  page.drawRectangle({ x: margin, y: cursor - 29, width, height: 29, color: blue });
  text('COMPONENT', margin + 12, cursor - 19, 10, bold, rgb(1, 1, 1));
  text('SELECTED MODEL', margin + 133, cursor - 19, 10, bold, rgb(1, 1, 1));
  cursor -= 29;
  parts.forEach(({ label, name, part }, index) => {
    const modelLines = wrapText(name, regular, 11, width - 147);
    const rowHeight = Math.max(34, modelLines.length * 14 + 15);
    if (index % 2 === 0) page.drawRectangle({ x: margin, y: cursor - rowHeight, width, height: rowHeight, color: pale });
    text(label, margin + 12, cursor - 21, 11, bold);
    modelLines.forEach((line, lineIndex) => text(line, margin + 133, cursor - 21 - lineIndex * 14, 11, regular, part ? ink : muted));
    cursor -= rowHeight;
  });

  cursor -= 33;
  text('Compatibility review', margin, cursor, 15, bold, blue);
  cursor -= 20;
  const findings = checkCompatibility(selection);
  const reviewLines = findings.length ? findings.map(({ severity, message }) => `${severity === 'conflict' ? 'Conflict' : 'Manual review'}: ${message}`) : ['No conflicts were detected among the parts checked.'];
  reviewLines.push('Confirm total power needs, cooling clearances, and any remaining parts before assembly.');
  for (const message of reviewLines) {
    const lines = wrapText(message, regular, 10.5, width);
    if (cursor - lines.length * 14 < 80) {
      page = newPage();
      cursor = 716;
      text('Compatibility review (continued)', margin, cursor, 15, bold, blue);
      cursor -= 20;
    }
    lines.forEach((line, index) => text(line, margin, cursor - index * 14, 10.5, regular, muted));
    cursor -= lines.length * 14 + 5;
  }

  const bytes = await document.save();
  return new Response(new Uint8Array(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="casencore-pc-build.pdf"',
      'Cache-Control': 'private, no-store',
    },
  });
}
