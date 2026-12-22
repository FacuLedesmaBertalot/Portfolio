import type { Crown } from '@/lib/scene/foliage/crowns';
import type { Shrub } from '@/lib/scene/foliage/shrubs';
import type { ShireTone } from '@/lib/scene/shire/garden';
import { TREE, TREE_INK, TRUNK } from '@/sections/contact/scene/shireTones';

export function Trees({ trees }: Readonly<{ trees: readonly Crown<ShireTone>[] }>) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {trees.map(({ key, tone, size, trunk, body, shade, light }) => (
        <g key={key}>
          <path d={trunk} fill="none" strokeWidth={size * 0.075} className={TRUNK} />
          <path d={body} fill="none" strokeWidth="1.8" className={TREE_INK} />
          <path d={body} className={TREE[tone].body} />
          <path d={shade} className={TREE[tone].shade} />
          <path d={light} className={TREE[tone].light} />
        </g>
      ))}
    </g>
  );
}

interface ShrubsProps {
  shrubs: Shrub;
  tones: { body: string; shade: string; light: string };
}

export function Shrubs({ shrubs, tones }: Readonly<ShrubsProps>) {
  return (
    <g>
      <path d={shrubs.body} fill="none" strokeWidth="1.8" className={TREE_INK} />
      <path d={shrubs.body} className={tones.body} />
      <path d={shrubs.shade} className={tones.shade} />
      <path d={shrubs.light} className={tones.light} />
    </g>
  );
}
