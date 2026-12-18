'use client';

import React, { useState } from 'react';
import { Bell, Heart, Sparkles } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import {
  Avatar,
  Badge,
  BottomSheet,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  Divider,
  GlassPanel,
  IconButton,
  Input,
  Modal,
  Progress,
  Radio,
  Select,
  Skeleton,
  Switch,
  Tabs,
  Textarea,
  Toast,
  Tooltip,
} from '@/components/ui';

export default function DesignSystemShowcasePage() {
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState<'a' | 'b'>('a');
  const [switched, setSwitched] = useState(true);
  const [tab, setTab] = useState('foundation');
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="space-y-2">
          <Breadcrumbs items={[{ label: 'VYBE' }, { label: 'Design System' }]} />
          <h1 className="text-3xl font-bold tracking-tight">VYBE Unified Design System</h1>
          <p className="text-sm text-zinc-400">
            Dark-first tokens, electric violet &amp; blue accents, and reusable Web UI primitives.
          </p>
        </div>

        <Tabs
          items={[
            { id: 'foundation', label: 'Foundation' },
            { id: 'surfaces', label: 'Surfaces & Overlays' },
            { id: 'feedback', label: 'Feedback & States' },
          ]}
          activeId={tab}
          onChange={setTab}
        />

        {tab === 'foundation' && (
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="space-y-4">
              <h2 className="text-lg font-semibold">Buttons &amp; Icon Buttons</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" leftIcon={<Sparkles className="h-4 w-4" />}>
                  Primary
                </Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button loading>Loading</Button>
              </div>
              <div className="flex items-center gap-3">
                <Tooltip text="Like">
                  <IconButton label="Like">
                    <Heart className="h-4 w-4 text-violet-400" />
                  </IconButton>
                </Tooltip>
                <IconButton label="Notifications" variant="primary">
                  <Bell className="h-4 w-4" />
                </IconButton>
              </div>
            </Card>

            <Card className="space-y-4">
              <h2 className="text-lg font-semibold">Inputs &amp; Controls</h2>
              <Input label="Display Name" placeholder="e.g. alex_creates" />
              <Input label="Error State" placeholder="Invalid handle" error="Handle is already taken" />
              <Textarea label="Bio" placeholder="Tell the community about yourself..." />
              <Select
                label="Feed Mode"
                options={[
                  { label: 'Balanced Discovery', value: 'balanced' },
                  { label: 'Chronological Only', value: 'chrono' },
                ]}
              />
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Checkbox checked={checked} onChange={setChecked} label="Consent required" />
                <Switch checked={switched} onChange={setSwitched} label="Reduced motion" />
                <Radio checked={radio === 'a'} onChange={() => setRadio('a')} label="Option A" />
                <Radio checked={radio === 'b'} onChange={() => setRadio('b')} label="Option B" />
              </div>
            </Card>
          </div>
        )}

        {tab === 'surfaces' && (
          <div className="grid gap-6 md:grid-cols-2">
            <GlassPanel className="space-y-4">
              <h2 className="text-lg font-semibold">Glass Panel &amp; Overlays</h2>
              <p className="text-sm text-zinc-400">
                Subtle glassmorphism with 1px translucent borders and backdrop blur.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
                <Button variant="secondary" onClick={() => setSheetOpen(true)}>
                  Open Bottom Sheet
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setToastVisible(true);
                    setTimeout(() => setToastVisible(false), 2500);
                  }}
                >
                  Trigger Toast
                </Button>
              </div>
            </GlassPanel>

            <Card className="space-y-4">
              <h2 className="text-lg font-semibold">Avatars &amp; Badges</h2>
              <div className="flex items-center gap-4">
                <Avatar name="Hashim Ali" size="sm" />
                <Avatar name="VYBE Creator" size="md" />
                <Avatar name="Moderator" size="lg" />
              </div>
              <Divider />
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="accent">AI Verified</Badge>
                <Badge variant="success">Approved</Badge>
                <Badge variant="warning">Pending</Badge>
                <Badge variant="danger">Flagged</Badge>
              </div>
            </Card>
          </div>
        )}

        {tab === 'feedback' && (
          <Card className="space-y-4">
            <h2 className="text-lg font-semibold">Skeletons &amp; Progress</h2>
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
            <Progress value={68} />
          </Card>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Consent Verification">
        <p className="text-sm text-zinc-400">
          This modal demonstrates VYBE&apos;s elevated surface, backdrop blur, and accessible dialog
          controls.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setModalOpen(false)}>Confirm</Button>
        </div>
      </Modal>

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Discovery Controls">
        <p className="text-sm text-zinc-400">
          Adjust your feed ranking weights transparently without hidden algorithms.
        </p>
      </BottomSheet>

      <Toast message="Design token preferences saved." visible={toastVisible} />
    </AppShell>
  );
}
