'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useSettingsStore } from '@/stores/settings/useSettingsStore';
import { SettingsShell } from '@/components/settings/SettingsShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export default function ContentSettingsPage() {
  const {
    sensitiveContentFilter,
    hiddenWords,
    feedRanking,
    updateSettings,
    addHiddenWord,
    removeHiddenWord,
  } = useSettingsStore();

  const [word, setWord] = useState('');

  return (
    <SettingsShell title="Content & Feed Personalization" subtitle="Control feed ranking, sensitive content, and hidden words.">
      <Card className="space-y-4 p-6 text-xs text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Feed Ranking Mode</span>
          <select value={feedRanking} onChange={(e) => updateSettings({ feedRanking: e.target.value as 'balanced' | 'following_first' | 'chronological' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="balanced">Balanced (Focus + Following)</option>
            <option value="following_first">Following First</option>
            <option value="chronological">Chronological</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <span>Sensitive Content Filter</span>
          <select value={sensitiveContentFilter} onChange={(e) => updateSettings({ sensitiveContentFilter: e.target.value as 'standard' | 'strict' | 'off' })} className="rounded-lg border border-white/10 bg-[#050507] px-2.5 py-1">
            <option value="standard">Standard</option>
            <option value="strict">Strict</option>
            <option value="off">Off</option>
          </select>
        </div>
      </Card>

      <Card className="space-y-4 p-6">
        <h2 className="text-sm font-semibold">Hidden Words</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addHiddenWord(word);
            setWord('');
          }}
          className="flex gap-2"
        >
          <div className="flex-1">
            <Input placeholder="Add word or hashtag..." value={word} onChange={(e) => setWord(e.target.value)} />
          </div>
          <Button type="submit" size="sm">Add</Button>
        </form>
        <div className="flex flex-wrap gap-2">
          {hiddenWords.map((w) => (
            <span key={w} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs">
              {w}
              <button type="button" onClick={() => removeHiddenWord(w)}><X className="h-3 w-3" /></button>
            </span>
          ))}
        </div>
      </Card>
    </SettingsShell>
  );
}
