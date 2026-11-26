import { anton } from '@/lib/poster';

/** One wall of a tunnel: a word stretched to fill its plane. Anton caps are ~0.875em tall, so 112 units fill the 100-unit box. */
export default function TunnelWall({ word, side }: { word: string; side: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
      <text
        x={side === 'left' ? 0 : 100}
        y="98.3"
        textAnchor={side === 'left' ? 'start' : 'end'}
        textLength="100"
        lengthAdjust="spacingAndGlyphs"
        fontSize="112"
        style={anton}
        fill="currentColor"
      >
        {word}
      </text>
    </svg>
  );
}
