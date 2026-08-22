'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { cn } from '@/lib/utils';

type CommonProps = {
  children: ReactNode;
  className?: string;
};

type RippleButtonProps =
  | (CommonProps & { as?: 'button' } & React.ComponentPropsWithoutRef<'button'>)
  | (CommonProps & { as: 'a' } & React.ComponentPropsWithoutRef<'a'>)
  | (CommonProps & { as: 'div' } & React.ComponentPropsWithoutRef<'div'>);

/**
 * Wraps a button, link, or div and adds a soft "water ripple" expanding
 * from the click point. Use for buttons, nav links, and cards.
 *
 * Renders each tag explicitly (rather than a generic `as` cast suppressed
 * with @ts-expect-error) so it stays type-safe across React/TypeScript
 * version bumps instead of depending on a suppressed error still existing.
 */
export default function RippleButton(props: RippleButtonProps) {
  const { children, className: customClassName, as = 'button', onClick, ...rest } = props;
  const ref = useRef<HTMLElement>(null);

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    const target = ref.current;
    if (target) {
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const span = document.createElement('span');
      span.className = 'ripple';
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.style.position = target.style.position || 'relative';
      target.style.overflow = 'hidden';
      target.appendChild(span);
      setTimeout(() => span.remove(), 650);
    }
    (onClick as ((e: MouseEvent<HTMLElement>) => void) | undefined)?.(e);
  };

  if (as === 'a') {
    return (
      <a
        {...(rest as React.ComponentPropsWithoutRef<'a'>)}
        ref={ref as unknown as React.Ref<HTMLAnchorElement>}
        className={cn(customClassName)}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  if (as === 'div') {
    return (
      <div
        {...(rest as React.ComponentPropsWithoutRef<'div'>)}
        ref={ref as unknown as React.Ref<HTMLDivElement>}
        className={cn(customClassName)}
        onClick={handleClick}
      >
        {children}
      </div>
    );
  }

  return (
    <button
      {...(rest as React.ComponentPropsWithoutRef<'button'>)}
      ref={ref as unknown as React.Ref<HTMLButtonElement>}
      className={cn(customClassName)}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}