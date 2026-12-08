import { signIn } from './actions';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main id="main" className="min-h-screen flex items-center justify-center px-6 bg-bg">
      <div className="glass w-full max-w-[380px] p-8">
        <div className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-2">Admin</div>
        <h1 className="font-display text-2xl mb-6">Sign in</h1>

        {error && (
          <div className="mb-4 text-[13px] text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form action={signIn} className="flex flex-col gap-4">
          <div>
            <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
              Email
            </label>
            <input type="email" name="email" required placeholder="you@example.com" />
          </div>
          <div>
            <label className="font-mono text-[10.5px] tracking-wide text-ink-faint uppercase block mb-1.5">
              Password
            </label>
            <input type="password" name="password" required placeholder="••••••••" />
          </div>
          <button
            type="submit"
            className="mt-2 rounded-xl px-6 py-3 text-[13.5px] font-medium bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-[0_8px_30px_-8px_rgba(59,130,246,0.5)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
          >
            Sign in
          </button>
        </form>

        <p className="text-[11.5px] text-ink-faint mt-6 leading-relaxed">
          Admin accounts are created in the Supabase dashboard (Authentication → Users) —
          see the README for setup steps.
        </p>
      </div>
    </main>
  );
}
