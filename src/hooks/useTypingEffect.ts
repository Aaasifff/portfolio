'use client';

import { useEffect, useState } from 'react';

/** Cycles through a list of strings with a typewriter type/delete effect. */
export function useTypingEffect(roles: string[]) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!roles.length) return;
    let ri = 0;
    let ci = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = roles[ri];
      setText(deleting ? full.slice(0, ci - 1) : full.slice(0, ci + 1));

      if (!deleting) {
        ci++;
        if (ci === full.length + 1) {
          deleting = true;
          timeout = setTimeout(tick, 1300);
          return;
        }
      } else {
        ci--;
        if (ci === 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 35 : 65);
    };

    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, [roles]);

  return text;
}
