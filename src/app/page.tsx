import Link from 'next/link';
import { ShieldCheck, Sparkles, SlidersHorizontal, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const PILLARS = [
  {
    icon: SlidersHorizontal,
    title: 'User-Controlled Discovery',
    description: 'Shape your feed with transparent ranking weights instead of hidden algorithms.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible Moderation',
    description: 'Clear content context, AI transparency labels, and mindful engagement.',
  },
  {
    icon: Users,
    title: 'Consent-Based Creation',
    description: 'Collaborative video remixes and duets require explicit creator approval.',
  },
];

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#050507] text-zinc-100">
      <header className="border-b border-white/10 bg-[#050507]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/vybe-logo.png" alt="VYBE" className="h-8 w-8 object-contain" />
            <span>VYBE</span>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            Foundation Ready
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <p className="mb-4 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-violet-300">
          Your Feed. Your Choice. Your VYBE.
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          A Responsible Social Media Platform
        </h1>
        <p className="mt-5 max-w-xl text-base text-zinc-400">
          Built for intentional discovery, content transparency, and consent-first collaboration.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/signup">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="secondary">
              Sign In
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid w-full gap-6 text-left md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-semibold text-zinc-100">{pillar.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-400">{pillar.description}</p>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
