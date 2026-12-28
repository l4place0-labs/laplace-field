'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy as Icon } from 'lucide-react';

export function Copy({ text, label }: { text?: string; label: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'manual'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text || window.location.href);
      setState('done');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setState('idle'), 2200);
    } catch {
      setState('manual');
    }
  }
  return (
    <div className="copy">
      <button onClick={copy} className="pill" aria-live="polite">
        {state === 'done' ? (
          <>
            <Check size={16} />
            Copied
          </>
        ) : (
          <>
            <Icon size={16} />
            {label}
          </>
        )}
      </button>
      {state === 'manual' && (
        <input
          type="text"
          aria-label="Select and copy this address"
          readOnly
          value={text || window.location.href}
          onFocus={(e) => e.target.select()}
          autoFocus
        />
      )}
    </div>
  );
}
