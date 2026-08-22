'use client';

export default function DeleteButton({
  action,
  confirmText = 'Delete this item?',
}: {
  action: () => Promise<{ error?: string } | void>;
  confirmText?: string;
}) {
  return (
    <form
      action={async () => {
        if (!confirm(confirmText)) return;
        const result = await action();
        if (result?.error) alert(result.error);
      }}
    >
      <button
        type="submit"
        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[12px] text-ink-faint hover:text-red-400 hover:border-red-400/40 transition"
      >
        Delete
      </button>
    </form>
  );
}
