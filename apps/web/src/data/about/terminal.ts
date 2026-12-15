export const terminalTitle = 'facundo@portfolio: ~';

export type TerminalLineId = 'whoami' | 'stack' | 'status';

export interface TerminalLine {
  id: TerminalLineId;
  command: string;
  marker?: boolean;
}

export const terminalLines: readonly TerminalLine[] = [
  { id: 'whoami', command: 'whoami' },
  { id: 'stack', command: 'cat stack.txt' },
  { id: 'status', command: './status.sh', marker: true },
];
