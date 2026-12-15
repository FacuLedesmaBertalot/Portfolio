import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

interface MotionToggleProps {
  paused: boolean;
  onToggle: () => void;
  className?: string;
}

export function MotionToggle({ paused, onToggle, className }: Readonly<MotionToggleProps>) {
  const { t } = useTranslation('hero');
  const Icon = paused ? Play : Pause;

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      aria-label={t(paused ? 'motion.resume' : 'motion.pause')}
      onClick={onToggle}
    >
      <Icon size={20} aria-hidden />
    </Button>
  );
}
