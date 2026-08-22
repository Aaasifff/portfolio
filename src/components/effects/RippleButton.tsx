'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { cn } from '@/lib/utils';

type CommonProps = {
  children: ReactNode;
  className?: string;
};

type RippleButtonProps =
  | (CommonProps & { as?: 'button' } & Omit<React.ComponentPropsWithoutRef<'button'>, 'className' | 'children'>)
  | (CommonProps & { as: 'a' } & Omit<React.ComponentPropsWithoutRef<'a'>, 'className' | 'children'>)
  | (CommonProps & { as: 'div' } & Omit<React.ComponentPropsWithoutRef<'div'>, 'className' | 'children'>);

/**
 * Wraps a button, anchor, or div and adds a soft "water ripple" expanding
 * from the click point. Use for buttons, nav links, and cards.
 *
 * Typed as a discriminated union on `as` so each tag keeps its own real
 * prop set (e.g. `href` only type-checks when `as="a"`) instead of an
 * `any`-typed catch-all.
 */
export default function RippleButton({ children, className, as = 'button', ...props }: RippleButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    const target = ref.current;
    if (!target) return;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

    (props as { onClick?: (e: MouseEvent<HTMLElement>) => void }).onClick?.(e);
  };

  return (
    <Tag ref={ref} className={cn(className)} {...props} onClick={handleClick}>
      {children}
    </Tag>
  );
}
