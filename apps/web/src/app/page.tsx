import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { colors } from '@vybe/design-tokens';

export default function HomePage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: colors.background.primary, color: colors.text.primary }}
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-violet-300 backdrop-blur-md">
        <Sparkles className="h-4 w-4 text-violet-400" />
        <span>VYBE Web Foundation</span>
      </div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Responsible Social Media
      </h1>
      <p className="mt-4 max-w-md text-sm text-zinc-400">
        Phase 1 Unified Design System is ready. Explore the component library and tokens below.
      </p>
      <Link
        href="/design-system"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
      >
        Open Design System Showcase
      </Link>
    </main>
  );
}
