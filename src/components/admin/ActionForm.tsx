'use client';

import type { ReactNode } from 'react';

export default function ActionForm({
  action,
  className,
  children,
}: {
  action: (formData: FormData) => Promise<{ error?: string } | void>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <form
      action={async (formData) => {
        const result = await action(formData);
        if (result?.error) alert(result.error);
      }}
      className={className}
    >
      {children}
    </form>
  );
}
