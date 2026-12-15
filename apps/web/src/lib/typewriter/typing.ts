export type CaretMode = 'steady' | 'blink';

export interface TypingFrame {
  text: string;
  cursor: number;
  wait: number;
  hold: boolean;
  key?: string;
}

export interface TypingStep {
  to: string;
  key?: string;
  hold?: number;
  keepTail?: boolean;
}

export interface TypingSpeed {
  type: number;
  erase: number;
}

export interface TypingPlan {
  intro: readonly TypingFrame[];
  loop: readonly TypingFrame[];
}

function commonPrefixLength(a: string, b: string): number {
  let length = 0;
  while (length < a.length && length < b.length && a[length] === b[length]) length += 1;
  return length;
}

function commonSuffixLength(a: string, b: string): number {
  let length = 0;
  while (length < a.length && length < b.length && a.at(-1 - length) === b.at(-1 - length)) {
    length += 1;
  }
  return length;
}

function editFrames(from: string, step: TypingStep, speed: TypingSpeed): TypingFrame[] {
  const { to, key, keepTail = false } = step;
  const prefix = commonPrefixLength(from, to);
  const suffix = keepTail ? commonSuffixLength(from.slice(prefix), to.slice(prefix)) : 0;
  const head = from.slice(0, prefix);
  const tail = to.slice(to.length - suffix);
  const erased = from.slice(prefix, from.length - suffix);
  const written = to.slice(prefix, to.length - suffix);
  const frames: TypingFrame[] = [];

  for (let kept = erased.length - 1; kept >= 0; kept -= 1) {
    const text = head + erased.slice(0, kept) + tail;
    frames.push({ text, cursor: prefix + kept, wait: speed.erase, hold: false, key });
  }
  for (let count = 1; count <= written.length; count += 1) {
    const text = head + written.slice(0, count) + tail;
    frames.push({ text, cursor: prefix + count, wait: speed.type, hold: false, key });
  }
  return frames;
}

export function planTyping(
  from: string,
  steps: readonly TypingStep[],
  speed: TypingSpeed,
): TypingFrame[] {
  const frames: TypingFrame[] = [];
  let current = from;

  for (const step of steps) {
    const [first, ...rest] = editFrames(current, step, speed) as [TypingFrame?, ...TypingFrame[]];
    if (first) {
      const opening = step.hold === undefined ? first : { ...first, wait: step.hold, hold: true };
      frames.push(opening, ...rest);
    }
    current = step.to;
  }
  return frames;
}
