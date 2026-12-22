import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-6 text-center text-zinc-100">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-sm text-zinc-400">This page could not be found.</p>
      <Link href="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
