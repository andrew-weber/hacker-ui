import React, { useEffect, useMemo, useState } from 'react';

export type TerminalProps = {
  lines: string[];
  prompt?: string;
  typingSpeedMsPerChar?: number;
  className?: string;
};

export function Terminal({
  lines,
  prompt = 'guest@hacker:~$ ',
  typingSpeedMsPerChar = 20,
  className = ''
}: TerminalProps) {
  const [displayed, setDisplayed] = useState<string[]>([]);

  const frames = useMemo(() => {
    const seq: string[] = [];
    for (const line of lines) {
      for (let i = 0; i <= line.length; i++) {
        seq.push(line.slice(0, i));
      }
      seq.push('\n');
    }
    return seq;
  }, [lines]);

  useEffect(() => {
    let i = 0;
    setDisplayed([]);
    const id = setInterval(() => {
      const next = frames[i++];
      if (next === undefined) {
        clearInterval(id);
        return;
      }
      if (next === '\n') {
        setDisplayed(prev => [...prev, '']);
      } else {
        setDisplayed(prev => {
          const copy = [...prev];
          if (copy.length === 0) copy.push('');
          copy[copy.length - 1] = next;
          return copy;
        });
      }
    }, typingSpeedMsPerChar);
    return () => clearInterval(id);
  }, [frames, typingSpeedMsPerChar]);

  return (
    <div className={`scanlines rounded-md border border-neon/20 bg-black/50 p-4 font-mono text-sm text-green-200/90 ${className}`}>
      {displayed.map((line, idx) => (
        <div key={idx}>
          <span className="text-neon/70">{prompt}</span>
          <span>{line}</span>
        </div>
      ))}
    </div>
  );
}
