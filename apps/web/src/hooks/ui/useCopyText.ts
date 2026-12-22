import { useEffect, useState } from 'react';

const NOTICE_MS = 2000;

type CopyStatus = 'idle' | 'copied' | 'failed';

export function useCopyText(text: string) {
  const [result, setResult] = useState<{ status: CopyStatus }>({ status: 'idle' });

  useEffect(() => {
    if (result.status !== 'copied') return;
    const timer = setTimeout(() => {
      setResult({ status: 'idle' });
    }, NOTICE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [result]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ status: 'copied' });
      return true;
    } catch {
      setResult({ status: 'failed' });
      return false;
    }
  };

  return { status: result.status, copy };
}
