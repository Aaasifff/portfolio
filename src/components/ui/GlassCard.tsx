import type { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export default function GlassCard({
  children,
  className,
  ...props
}: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('glass', className)} {...props}>
      {children}
    </div>
  );
}
