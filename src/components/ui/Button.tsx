import type { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import RippleButton from '@/components/effects/RippleButton';

export default function Button({
  children,
  href,
  variant = 'primary',
  className,
  type = 'button',
}: {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
}) {
  const base =
    'inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[13.5px] font-medium tracking-wide transition-all duration-300';
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.5)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]'
      : 'border border-blue-500/40 bg-white/5 backdrop-blur-sm text-gray-200 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-500/10';

  if (href) {
    return (
      <RippleButton as="a" href={href} className={cn(base, styles, className)}>
        {children}
      </RippleButton>
    );
  }
  return (
    <RippleButton as="button" className={cn(base, styles, className)}>
      {children}
    </RippleButton>
  );
}
