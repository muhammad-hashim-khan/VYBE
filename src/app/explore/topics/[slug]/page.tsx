import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DISCOVERY_ITEMS, EXPLORE_TOPICS } from '@/features/explore/data/exploreMockData';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = EXPLORE_TOPICS.find((t) => t.slug === slug);

  if (!topic) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-6 text-center text-zinc-100">
        <h1 className="text-2xl font-bold">Topic not found</h1>
        <Link href="/explore" className="mt-4">
          <Button>Back to Explore</Button>
        </Link>
      </div>
    );
  }

  const related = DISCOVERY_ITEMS.filter((item) => item.category === topic.category);

  return (
    <div className="min-h-screen bg-[#050507] px-6 py-10 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>

        <Card className="space-y-3 p-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-violet-300">{topic.category}</span>
            <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-blue-300">
              {topic.trendLabel}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{topic.name}</h1>
          <p className="text-sm text-zinc-400">{topic.description}</p>
          <p className="text-xs text-zinc-500">{topic.discussionCount}</p>
        </Card>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-zinc-200">Related Discovery</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Card key={item.id} className="space-y-2 p-4">
                <span className="text-[11px] text-violet-300">{item.contextLabel}</span>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-zinc-400">{item.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
