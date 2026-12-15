import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { heroRoles, type HeroRoleId } from '@/data/hero/heroRoles';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useTypingPlan } from '@/hooks/typewriter/useTypingPlan';
import {
  planTyping,
  type CaretMode,
  type TypingPlan,
  type TypingSpeed,
} from '@/lib/typewriter/typing';

const NAME_DELAY = 350;
const NAME_SPEED: TypingSpeed = { type: 55, erase: 32 };
const NAME_DRAFT_HOLD = 450;
const ROLE_DELAY = 200;
const ROLE_SPEED: TypingSpeed = { type: 38, erase: 26 };
const ROLE_HOLD = 2400;
const DEFAULT_ROLE: HeroRoleId = 'fullstack';

interface HeroSequenceOptions {
  paused: boolean;
}

function caretMode(blinking: boolean): CaretMode {
  return blinking ? 'blink' : 'steady';
}

export function useHeroSequence({ paused }: Readonly<HeroSequenceOptions>) {
  const { t } = useTranslation('hero');
  const reduced = usePrefersReducedMotion();

  const namePlan = useMemo<TypingPlan>(() => {
    const name = t('name');
    const draft = t('nameDraft');
    const steps = [{ to: draft }, { to: name, hold: NAME_DRAFT_HOLD }];
    return { intro: planTyping('', steps, NAME_SPEED), loop: [] };
  }, [t]);

  const rolePlan = useMemo<TypingPlan>(() => {
    const label = (id: HeroRoleId) => t(`role.${id}`);
    const loopSteps = [...heroRoles.slice(1), DEFAULT_ROLE].map((id) => ({
      to: label(id),
      key: id,
      hold: ROLE_HOLD,
      keepTail: true,
    }));
    return {
      intro: planTyping('', [{ to: label(DEFAULT_ROLE), key: DEFAULT_ROLE }], ROLE_SPEED),
      loop: planTyping(label(DEFAULT_ROLE), loopSteps, ROLE_SPEED),
    };
  }, [t]);

  const name = useTypingPlan(namePlan, { delay: NAME_DELAY });
  const role = useTypingPlan(rolePlan, { delay: ROLE_DELAY, enabled: name.done, paused });

  return {
    name: { ...name, caret: reduced || name.done ? undefined : caretMode(name.holding) },
    role: {
      ...role,
      caret: reduced || !name.done ? undefined : caretMode(role.holding && !paused),
    },
    roleId: heroRoles.find((id) => id === role.key) ?? DEFAULT_ROLE,
  };
}
