// Renders verse-card images (PNG) at build time with satori + resvg.
// Used by /cards/[slug].png (link previews) and /pins/[slug].png (Pinterest).
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const fontDir = join(process.cwd(), 'src/assets/fonts');
const font = (file: string) => readFileSync(join(fontDir, file));

const FONTS = [
  { name: 'Lora', data: font('lora-600-normal.ttf'), weight: 600 as const, style: 'normal' as const },
  { name: 'Lora', data: font('lora-400-italic.ttf'), weight: 400 as const, style: 'italic' as const },
  { name: 'Inter', data: font('inter-400-normal.ttf'), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter-600-normal.ttf'), weight: 600 as const, style: 'normal' as const },
];

const C = {
  bg: '#faf7f2',
  panel: '#f3e9dc',
  ink: '#2b2a28',
  muted: '#6b665e',
  accent: '#8a5a2b',
};

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children },
});

export interface CardInput {
  title: string;      // e.g. "When you're afraid"
  verse: string;      // verse text
  reference: string;  // e.g. "Isaiah 41:10 (KJV)"
}

// Pick a verse size that keeps long verses inside the card.
function verseSize(text: string, base: number) {
  const n = text.length;
  if (n < 90) return base;
  if (n < 160) return Math.round(base * 0.84);
  if (n < 240) return Math.round(base * 0.72);
  return Math.round(base * 0.62);
}

function brand(size: number): Node {
  return h('div', { alignItems: 'center', gap: size * 0.5 },
    h('div', { width: size * 1.6, height: size * 1.6, borderRadius: size * 0.36, background: C.accent, alignItems: 'center', justifyContent: 'center', position: 'relative' },
      h('div', { position: 'absolute', width: size * 0.22, height: size * 1.0, background: C.bg, borderRadius: 2 }, ''),
      h('div', { position: 'absolute', width: size * 0.76, height: size * 0.22, background: C.bg, borderRadius: 2, top: size * 0.5 }, ''),
    ),
    h('div', { fontFamily: 'Lora', fontWeight: 600, fontSize: size, color: C.ink }, 'Call', h('span', { color: C.accent }, 'Christ')),
  );
}

function card(input: CardInput, w: number, hgt: number, tall: boolean): Node {
  const pad = tall ? 90 : 64;
  const inner = w - pad * 2;
  const panelPadX = tall ? 56 : 40;
  const border = tall ? 10 : 8;
  const textW = inner - panelPadX * 2 - border;
  const vSize = tall ? Math.round(verseSize(input.verse, 70) * 1.12) : verseSize(input.verse, 40);
  const headerH = tall ? 230 : 96;
  const footerH = tall ? 60 : 40;
  const gap = tall ? 50 : 22;
  const panelH = hgt - pad * 2 - headerH - footerH - gap * 2;
  return h('div', { width: w, height: hgt, background: C.bg, flexDirection: 'column', padding: pad, fontFamily: 'Inter', color: C.ink, boxSizing: 'border-box' },
    h('div', { width: inner, height: headerH, flexDirection: 'column', justifyContent: 'flex-end', gap: tall ? 26 : 12 },
      brand(tall ? 34 : 26),
      tall
        ? h('div', { fontFamily: 'Lora', fontWeight: 600, fontSize: input.title.length > 34 ? 50 : 58, lineHeight: 1.15, color: C.ink }, input.title)
        : h('div', { fontSize: 24, color: C.muted, fontWeight: 600 }, input.title),
    ),
    h('div', { width: inner, height: panelH, marginTop: gap, background: C.panel, borderLeft: `${border}px solid ${C.accent}`, borderRadius: tall ? 18 : 14, padding: `0 ${panelPadX}px`, flexDirection: 'column', justifyContent: 'center', boxSizing: 'border-box' },
      h('div', { width: textW, fontFamily: 'Lora', fontStyle: 'italic', fontWeight: 400, fontSize: vSize, lineHeight: 1.38, color: C.ink }, `“${input.verse}”`),
      h('div', { width: textW, marginTop: tall ? 34 : 16, fontSize: tall ? 28 : 21, fontWeight: 600, color: C.accent }, input.reference),
    ),
    h('div', { width: inner, height: footerH, marginTop: gap, justifyContent: 'space-between', alignItems: 'center', fontSize: tall ? 28 : 21, color: C.muted },
      h('div', {}, tall ? 'Scripture and a prayer for this moment' : 'Scripture and a prayer you can pray right now'),
      h('div', { fontWeight: 600, color: C.accent }, 'callchrist.com'),
    ),
  );
}

async function render(node: Node, w: number, hgt: number) {
  const svg = await satori(node as any, { width: w, height: hgt, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng();
}

export const renderLinkCard = (i: CardInput) => render(card(i, 1200, 630, false), 1200, 630);
export const renderPin = (i: CardInput) => render(card(i, 1000, 1500, true), 1000, 1500);
