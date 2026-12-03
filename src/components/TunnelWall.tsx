import { anton } from '@/lib/poster';

/**
 * One wall of a tunnel: a word stretched to fill its plane. Anton caps are ~0.875em tall, so 112 units fill the 100-unit box.
 * With `misprint`, a fluorescent pink copy sits slightly off-register behind the ink, like a two-colour riso print.
 */
export default function TunnelWall({ word, side, misprint = false }: { word: string; side: 'left' | 'right'; misprint?: boolean }) {
  const text = {
    textAnchor: side === 'left' ? ('start' as const) : ('end' as const),
    textLength: 100,
    lengthAdjust: 'spacingAndGlyphs' as const,
    fontSize: 112,
    style: anton,
  };
  const x = side === 'left' ? 0 : 100;

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
      {misprint && (
        <text {...text} x={x + 1.2} y={98.3 + 2.2} fill="var(--color-pop)">
          {word}
        </text>
      )}
      <text {...text} x={x} y={98.3} fill="currentColor">
        {word}
      </text>
    </svg>
  );
}
