import { cleanEdits } from '@/vendor/lens/render/edits';
import type { Edits, LensResult } from '@/vendor/lens/types';

export function correctedBlocks(answer: LensResult, lines: string[]): Edits | undefined {
  const next: Edits = {};
  answer.blocks.forEach((block, i) => {
    const edit = { ...answer.edits?.[i] };
    const value = lines[i] ?? edit.text ?? block.translation;
    if (value === block.translation) delete edit.text;
    else edit.text = value;
    next[i] = edit;
  });
  return cleanEdits(next, answer.blocks.length);
}

export function ocrParagraphs(answer: LensResult): string[] {
  return answer.ocr.map(p => p.lines.map(line => line.text).join('\n'));
}

export function correctedOcr(answer: LensResult, lines: string[]): LensResult['ocrEdits'] {
  const next: Record<number, string> = {};
  ocrParagraphs(answer).forEach((original, i) => {
    const value = lines[i] ?? answer.ocrEdits?.[i] ?? original;
    if (value !== original) next[i] = value.slice(0, 10000);
  });
  return Object.keys(next).length ? next : undefined;
}

export function transcript(lines: string[]): string {
  return lines.filter(text => text.trim()).join('\n\n');
}
