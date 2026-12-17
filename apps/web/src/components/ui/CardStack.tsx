import { Card } from '@/components/ui/Card';
import { PinnedStack, type StackItem } from '@/components/ui/PinnedStack';
import { useMediaQuery } from '@/hooks/layout/useMediaQuery';

const usable = '(prefers-reduced-motion: no-preference) and (pointer: fine)';
const fitsInScreen = `${usable} and (min-height: 45rem), ${usable} and (min-width: 40rem) and (min-height: 35rem)`;

export function CardStack({ items }: Readonly<{ items: readonly StackItem[] }>) {
  const pinned = useMediaQuery(fitsInScreen);
  if (pinned) return <PinnedStack items={items} />;
  return (
    <div className="flex flex-col gap-6">
      {items.map((item) => (
        <Card key={item.id}>{item.content}</Card>
      ))}
    </div>
  );
}
