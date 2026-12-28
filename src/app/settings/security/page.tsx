'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Search as SidebarSearchIcon,
  Layers,
  User as SidebarUserIcon,
  Eye,
  Shield,
  Sparkles as SidebarSparklesIcon,
  Compass,
  Film,
  Users,
  Bell,
  Palette,
  Accessibility,
  Globe,
  Lock,
  Link2,
  Database,
  HelpCircle,
  LifeBuoy,
  Pin,
  PinOff,
  SlidersHorizontal,
} from 'lucide-react';

const SETTINGS_SIDEBAR_CATEGORIES = [
  { id: 'Overview', label: 'Overview', icon: Layers },
  { id: 'Account Centre', label: 'Account Centre', icon: SidebarUserIcon },
  { id: 'Privacy & Audience', label: 'Privacy & Audience', icon: Eye },
  { id: 'Security', label: 'Security', icon: Shield },
  { id: 'Interests', label: 'Interests', icon: Compass },
  { id: 'StoryForge', label: 'StoryForge', icon: Film },
  { id: 'Notifications', label: 'Notifications', icon: Bell },
  { id: 'Content & Feed', label: 'Content & Feed', icon: SlidersHorizontal },
  { id: 'Accessibility', label: 'Accessibility', icon: Accessibility },
  { id: 'Language & Region', label: 'Language & Region', icon: Globe },
  { id: 'Contact Support', label: 'Contact Support', icon: LifeBuoy },
];

// ---------- Inline Crisp SVG Icon Components (Lucide-style) ----------
type IconProps = { className?: string; strokeWidth?: number; fill?: string };

const Icon = ({
  d,
  className = 'w-4 h-4',
  strokeWidth = 1.9,
  fill = 'none',
  children,
}: IconProps & { d?: string; children?: React.ReactNode }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const ArrowLeftIcon = (p: IconProps) => <Icon {...p} d="M19 12H5M12 19l-7-7 7-7" />;
const ChevronRightIcon = (p: IconProps) => <Icon {...p} d="M9 18l6-6-6-6" />;
const ChevronDownIcon = (p: IconProps) => <Icon {...p} d="M6 9l6 6 6-6" />;
const SparklesIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"
  />
);
const SearchIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);
const ShieldIcon = (p: IconProps) => <Icon {...p} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const ShieldCheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </Icon>
);
const LockIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </Icon>
);
const KeyIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="7.5" cy="15.5" r="5.5" />
    <path d="M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3" />
  </Icon>
);
const FingerprintIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
    <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
    <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
    <path d="M2 12a10 10 0 0 1 18-6" />
    <path d="M2 16h.01" />
    <path d="M21.8 16c.2-2 .131-5.354 0-6" />
    <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
    <path d="M8.65 22c.21-.66.45-1.32.57-2" />
    <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
  </Icon>
);
const LaptopIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </Icon>
);
const SmartphoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </Icon>
);
const CheckIcon = (p: IconProps) => <Icon {...p} d="M20 6L9 17l-5-5" />;
const XIcon = (p: IconProps) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />;
const CopyIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Icon>
);
const DownloadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);
const RefreshIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </Icon>
);
const TrashIcon = (p: IconProps) => (
  <Icon {...p}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6" />
  </Icon>
);
const PlusIcon = (p: IconProps) => <Icon {...p} d="M12 5v14M5 12h14" />;
const MailIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6l-10 7L2 6" />
  </Icon>
);
const PhoneIcon = (p: IconProps) => (
  <Icon
    {...p}
    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
  />
);
const ActivityIcon = (p: IconProps) => <Icon {...p} d="M22 12h-4l-3 9L9 3l-3 9H2" />;
const LogOutIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </Icon>
);
const AlertTriangleIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </Icon>
);

// ---------- Types & Seed Data ----------
type TwoFactorMethod = 'app' | 'fido2' | 'sms';

interface PasskeyItem {
  id: string;
  name: string;
  platform: string;
  createdAt: string;
  lastUsed: string;
}

interface DeviceSession {
  id: string;
  device: string;
  client: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
  type: 'laptop' | 'phone';
  ipMasked: string;
  osVersion: string;
  encryption: string;
  signedInAt: string;
}

interface SecurityEvent {
  id: string;
  title: string;
  detail: string;
  time: string;
  status: 'Verified' | 'Updated' | 'Alert';
}

const INITIAL_PASSKEYS: PasskeyItem[] = [
  {
    id: 'pk-1',
    name: 'MacBook Pro Touch ID',
    platform: 'Apple iCloud Keychain',
    createdAt: 'Oct 14, 2026',
    lastUsed: '2h ago',
  },
];

const INITIAL_SESSIONS: DeviceSession[] = [
  {
    id: 's-1',
    device: 'MacBook Pro 16"',
    client: 'Chrome',
    location: 'Coimbatore, IN',
    lastActive: 'Active now',
    isCurrent: true,
    type: 'laptop',
    ipMasked: '103.241.***.42',
    osVersion: 'macOS Sequoia 15.2 · Chrome 131',
    encryption: 'TLS 1.3 · Hardware-bound token',
    signedInAt: 'Today, 09:12 AM IST',
  },
  {
    id: 's-2',
    device: 'iPhone 16 Pro',
    client: 'VYBE iOS',
    location: 'Bengaluru, IN',
    lastActive: '18m ago',
    isCurrent: false,
    type: 'phone',
    ipMasked: '49.207.***.118',
    osVersion: 'iOS 18.2 · VYBE 4.8.1',
    encryption: 'TLS 1.3 · Secure Enclave',
    signedInAt: 'Yesterday, 07:45 PM IST',
  },
];

const INITIAL_EVENTS: SecurityEvent[] = [
  {
    id: 'ev-1',
    title: 'Successful sign-in',
    detail: 'MacBook Pro 16" · Chrome · Coimbatore, IN',
    time: 'Today, 09:12 AM',
    status: 'Verified',
  },
  {
    id: 'ev-2',
    title: 'Passkey verified',
    detail: 'MacBook Pro Touch ID · iCloud Keychain',
    time: '2h ago',
    status: 'Verified',
  },
  {
    id: 'ev-3',
    title: 'Mobile session refreshed',
    detail: 'iPhone 16 Pro · VYBE iOS · Bengaluru, IN',
    time: '18m ago',
    status: 'Verified',
  },
  {
    id: 'ev-4',
    title: 'Recovery email confirmed',
    detail: 'v***@vybe.social verified via magic link',
    time: 'Dec 18, 2026',
    status: 'Updated',
  },
];

const generateRecoveryCodes = (): string[] => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 8 }, () => {
    const seg1 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    const seg2 = Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    return `${seg1}-${seg2}`;
  });
};

// ---------- Reusable Toggle Switch ----------
function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full p-0.5 transition-all duration-200 shrink-0 ${
        checked
          ? 'bg-gradient-to-r from-violet-600 to-indigo-500 shadow-[0_0_16px_rgba(124,58,237,0.5)]'
          : 'bg-white/[0.14] hover:bg-white/[0.2]'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function SecuritySettingsPage() {
  const router = useRouter();

  // Core Security States (starts at 68/100 matching original screenshot)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState<TwoFactorMethod>('app');
  const [backupCodesSaved, setBackupCodesSaved] = useState(false);
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>(() => generateRecoveryCodes());
  const [passkeys, setPasskeys] = useState<PasskeyItem[]>(INITIAL_PASSKEYS);
  const [addedNewPasskey, setAddedNewPasskey] = useState(false);
  const [sessions, setSessions] = useState<DeviceSession[]>(INITIAL_SESSIONS);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  const [loginAlerts, setLoginAlerts] = useState(false);
  const [require2faSensitive, setRequire2faSensitive] = useState(true);
  const [suspiciousIpLock, setSuspiciousIpLock] = useState(true);
  const [events, setEvents] = useState<SecurityEvent[]>(INITIAL_EVENTS);

  // Modals
  const [showCodesModal, setShowCodesModal] = useState(false);
  const [showPasskeyModal, setShowPasskeyModal] = useState(false);
  const [passkeyNameDraft, setPasskeyNameDraft] = useState('');
  const [isScanningBiometric, setIsScanningBiometric] = useState(false);

  // Search & Navigation Sidebar
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [sidebarQuery, setSidebarQuery] = useState('');
  const filteredSidebarItems = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return SETTINGS_SIDEBAR_CATEGORIES;
    return SETTINGS_SIDEBAR_CATEGORIES.filter((c) => c.label.toLowerCase().includes(q));
  }, [sidebarQuery]);

  const hideTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((msg: string) => setToast(msg), []);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // ⌘K / Ctrl+K shortcut & Escape modal close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setShowCodesModal(false);
        if (!isScanningBiometric) setShowPasskeyModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isScanningBiometric]);

  const appendEvent = useCallback(
    (title: string, detail: string, status: SecurityEvent['status'] = 'Updated') => {
      setEvents((prev) => [{ id: `ev-${Date.now()}`, title, detail, time: 'Just now', status }, ...prev.slice(0, 7)]);
    },
    []
  );

  // Live Security Score Calculation (starts at 68/100, dynamically up to 100/100)
  const securityScore = useMemo(() => {
    let score = 68;
    if (twoFactorEnabled) score += 18;
    if (addedNewPasskey) score += 8;
    if (backupCodesSaved) score += 6;
    if (loginAlerts) score += 4;
    return Math.min(100, score);
  }, [twoFactorEnabled, addedNewPasskey, backupCodesSaved, loginAlerts]);

  const scoreMeta = useMemo(() => {
    if (securityScore >= 95) {
      return {
        label: 'Fortress',
        stroke: '#a78bfa',
        badgeClass:
          'bg-gradient-to-r from-violet-500/20 to-emerald-500/20 text-emerald-300 border-violet-400/35',
      };
    }
    if (securityScore >= 85) {
      return {
        label: 'Strong',
        stroke: '#34d399',
        badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
      };
    }
    return {
      label: 'Moderate',
      stroke: '#fbbf24',
      badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    };
  }, [securityScore]);

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (securityScore / 100) * ringCircumference;

  // Actions
  const handleToggle2FA = (next: boolean) => {
    setTwoFactorEnabled(next);
    if (next) {
      notify('Two-Factor Authentication enabled (+18 score)');
      appendEvent(
        '2FA enabled',
        `Primary method: ${
          twoFactorMethod === 'app' ? 'Authenticator App' : twoFactorMethod === 'fido2' ? 'Security Key' : 'SMS Backup'
        }`,
        'Verified'
      );
    } else {
      notify('Two-Factor Authentication disabled');
      appendEvent('2FA disabled', 'Account security score dropped', 'Alert');
    }
  };

  const handleCopyCodes = async () => {
    const text = recoveryCodes.join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in sandboxed iframes
    }
    setBackupCodesSaved(true);
    notify('8 backup recovery codes copied to clipboard');
    appendEvent('Recovery codes copied', 'Backup codes secured (+6 score)', 'Verified');
  };

  const handleDownloadCodes = () => {
    const content = `VYBE Recovery Codes (@vybeofficial)\nGenerated: ${new Date().toLocaleDateString()}\n\n${recoveryCodes.join(
      '\n'
    )}\n\nKeep these single-use codes in a safe place.`;
    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'vybe-recovery-codes.txt';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback ignored
    }
    setBackupCodesSaved(true);
    notify('Downloaded vybe-recovery-codes.txt');
    appendEvent('Recovery codes downloaded', 'Saved locally as .txt file', 'Verified');
  };

  const handleRegenerateCodes = () => {
    setRecoveryCodes(generateRecoveryCodes());
    notify('Generated 8 fresh recovery codes (old codes invalidated)');
    appendEvent('Recovery codes rotated', 'Previous codes invalidated', 'Updated');
  };

  const handleRegisterPasskey = (e: React.FormEvent) => {
    e.preventDefault();
    const label = passkeyNameDraft.trim() || 'iPhone 16 Pro Face ID';
    setIsScanningBiometric(true);
    window.setTimeout(() => {
      const newKey: PasskeyItem = {
        id: `pk-${Date.now()}`,
        name: label,
        platform: 'FIDO2 / WebAuthn Device',
        createdAt: 'Dec 24, 2026',
        lastUsed: 'Just now',
      };
      setPasskeys((prev) => [newKey, ...prev]);
      setAddedNewPasskey(true);
      setIsScanningBiometric(false);
      setShowPasskeyModal(false);
      setPasskeyNameDraft('');
      notify(`Passkey "${label}" registered (+8 score)`);
      appendEvent('New passkey added', `${label} bound via WebAuthn`, 'Verified');
    }, 1150);
  };

  const handleDeletePasskey = (id: string, name: string) => {
    setPasskeys((prev) => prev.filter((k) => k.id !== id));
    notify(`Removed passkey "${name}"`);
    appendEvent('Passkey removed', name, 'Alert');
  };

  const handleRevokeSession = (id: string, device: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    notify(`Revoked session on ${device}`);
    appendEvent('Session revoked', `Signed out ${device}`, 'Updated');
  };

  const handleSignOutOthers = () => {
    const otherCount = sessions.filter((s) => !s.isCurrent).length;
    if (otherCount === 0) {
      notify('No other active sessions to sign out');
      return;
    }
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    notify(`Signed out ${otherCount} other device${otherCount === 1 ? '' : 's'}`);
    appendEvent('Signed out other devices', `${otherCount} session(s) terminated`, 'Updated');
  };

  // Search filtering
  const q = searchQuery.trim().toLowerCase();
  const matches = (...terms: string[]) => !q || terms.some((t) => t.toLowerCase().includes(q));
  const show2FA = matches('two-factor', '2fa', 'authenticator', 'fido2', 'sms', 'backup', 'recovery codes');
  const showPasskeys = matches('passkey', 'biometrics', 'touch id', 'face id', 'webauthn', 'hardware');
  const showSessions = matches(
    'active sessions',
    'devices',
    'macbook',
    'iphone',
    'chrome',
    'coimbatore',
    'bengaluru',
    'revoke',
    'sign out'
  );
  const showProtection = matches(
    'login protection',
    'alerts',
    'unrecognized',
    'sensitive',
    'suspicious ip',
    'auto-lock',
    'activity log',
    'timeline'
  );

  // Sidebar Hover Handlers
  const scheduleReveal = () => {
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    if (sidebarOpen || revealTimer.current) return;
    revealTimer.current = window.setTimeout(() => {
      setSidebarOpen(true);
      revealTimer.current = null;
    }, 75);
  };
  const keepOpen = () => {
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    setSidebarOpen(true);
  };
  const scheduleHide = () => {
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
    if (sidebarPinned) return;
    hideTimer.current = window.setTimeout(() => setSidebarOpen(false), 240);
  };
  const isSidebarVisible = sidebarOpen || sidebarPinned;

  const quickWins = [
    {
      id: '2fa',
      label: 'Enable Two-Factor Auth',
      bonus: '+18',
      done: twoFactorEnabled,
      action: () => handleToggle2FA(true),
    },
    {
      id: 'passkey',
      label: 'Add a second passkey',
      bonus: '+8',
      done: addedNewPasskey,
      action: () => setShowPasskeyModal(true),
    },
    {
      id: 'codes',
      label: 'Save backup recovery codes',
      bonus: '+6',
      done: backupCodesSaved,
      action: () => setShowCodesModal(true),
    },
    {
      id: 'alerts',
      label: 'Turn on login alerts',
      bonus: '+4',
      done: loginAlerts,
      action: () => {
        setLoginAlerts(true);
        notify('Unrecognized Login Alerts enabled');
        appendEvent('Login alerts enabled', 'Instant push & email alerts active', 'Verified');
      },
    },
  ];

  return (
    <div
      className="relative min-h-screen w-full text-zinc-100 overflow-x-hidden selection:bg-violet-500/30"
      style={{
        backgroundColor: '#050508',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <style>{`
        @keyframes handlePulse {
          0%, 100% { opacity: 0.55; box-shadow: 0 0 10px rgba(124, 58, 237, 0.55); }
          50% { opacity: 1; box-shadow: 0 0 22px rgba(139, 92, 246, 0.95); }
        }
        .animate-handle { animation: handlePulse 2.5s ease-in-out infinite; }
        @keyframes bioPulse {
          0%, 100% { transform: scale(1); opacity: 0.85; box-shadow: 0 0 0 0 rgba(139,92,246,0.5); }
          50% { transform: scale(1.06); opacity: 1; box-shadow: 0 0 0 18px rgba(139,92,246,0); }
        }
        .animate-bio { animation: bioPulse 1.15s ease-in-out infinite; }
      `}</style>

      {/* Ambient Obsidian Glow Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-44 -left-32 w-[540px] h-[540px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-140px] right-[-80px] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, transparent 70%)' }}
        />
      </div>

      {/* Left-Edge Auto-Reveal Pinnable Navigation Sidebar */}
      <div
        onMouseEnter={scheduleReveal}
        aria-label="Hover left edge to reveal VYBE navigation"
        className="fixed left-0 top-0 h-full w-5 z-40 cursor-e-resize flex items-center"
      >
        <div
          className={`w-1.5 h-24 rounded-r-full transition-all duration-300 ${
            isSidebarVisible ? 'opacity-0 -translate-x-4' : 'animate-handle'
          }`}
          style={{ background: 'linear-gradient(180deg, transparent, #8B5CF6, transparent)' }}
        />
      </div>

      {isSidebarVisible && !sidebarPinned && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[3px]" />
      )}

      <aside
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleHide}
        className={`fixed left-0 top-0 h-screen w-72 z-50 flex flex-col border-r border-white/[0.08] transition-transform duration-300 ease-out shadow-[24px_0_80px_rgba(0,0,0,0.9)] ${
          isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(13,13,22,0.94) 0%, rgba(5,5,9,0.97) 100%)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
        }}
      >
        <div className="p-4 border-b border-white/[0.07]">
          <div className="flex items-center justify-between mb-3.5">
            <button
              onClick={() => router.push('/home')}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>

            <button
              onClick={() => setSidebarPinned((p) => !p)}
              title={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
              aria-label={sidebarPinned ? 'Unpin sidebar' : 'Pin sidebar'}
              className={`p-1.5 rounded-lg border transition-all ${
                sidebarPinned
                  ? 'bg-violet-500/15 border-violet-400/35 text-violet-300'
                  : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {sidebarPinned ? <Pin className="w-3.5 h-3.5" /> : <PinOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="relative">
            <SidebarSearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={sidebarQuery}
              onChange={(e) => setSidebarQuery(e.target.value)}
              placeholder="Search settings…"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white/25"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {filteredSidebarItems.map((cat) => {
            const CatIcon = cat.icon;
            const active = cat.id === 'Security';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!sidebarPinned) setSidebarOpen(false);
                  if (cat.id === 'Account Centre') {
                    router.push('/settings/account');
                  } else if (cat.id === 'Privacy & Audience') {
                    router.push('/settings/privacy');
                  } else if (cat.id === 'Interests') {
                    router.push('/settings/interests');
                  } else if (cat.id === 'Notifications') {
                    router.push('/settings/notifications');
                  } else if (cat.id !== 'Security') {
                    router.push('/settings');
                  }
                }}
                className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all text-left ${
                  active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
                style={
                  active
                    ? {
                        background: 'linear-gradient(90deg, rgba(124, 58, 237, 0.28) 0%, rgba(124, 58, 237, 0.08) 100%)',
                        boxShadow: 'inset 0 0 0 1px rgba(124, 58, 237, 0.35)',
                      }
                    : undefined
                }
              >
                {active && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                    style={{ backgroundColor: '#7C3AED', boxShadow: '0 0 12px #7C3AED' }}
                  />
                )}
                <CatIcon className={`w-4 h-4 shrink-0 ${active ? 'text-violet-300' : 'text-zinc-500'}`} />
                <span className="truncate">{cat.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-white/[0.07]">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-white/[0.03]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white shrink-0">
              VO
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Vybeofficial</p>
              <p className="text-[10px] text-zinc-400 truncate">@vybeofficial</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className={`relative z-10 min-h-screen flex flex-col transition-[padding] duration-300 ${sidebarPinned ? 'lg:pl-72' : 'pl-0'}`}>
        {/* Sticky Frosted-Glass Top Bar */}
        <header className="sticky top-0 z-30 pt-3 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-2xl bg-[#090910]/80 border border-white/[0.08] backdrop-blur-2xl px-3.5 sm:px-5 h-16 flex items-center justify-between gap-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]">
            {/* Left Breadcrumb */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                onClick={keepOpen}
                aria-label="Open VYBE navigation"
                className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 hover:bg-violet-500/25 transition-colors shrink-0"
              >
                <SparklesIcon className="w-4 h-4" />
              </button>
              <div className="hidden sm:flex items-center gap-1.5 text-xs min-w-0">
                <span className="text-zinc-400 truncate">Settings &amp; Activity</span>
                <ChevronRightIcon className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                <span className="font-semibold text-white truncate">Security</span>
              </div>
              <span className="sm:hidden text-xs font-semibold text-white truncate">Security</span>
            </div>

            {/* Centered Search Bar with ⌘K */}
            <div className="flex-1 max-w-md relative hidden md:block">
              <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search settings..."
                className="w-full pl-9 pr-12 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50 transition-colors"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.1] text-[10px] font-medium text-zinc-400">
                ⌘K
              </kbd>
            </div>

            {/* Right User Pill */}
            <div className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white shadow-inner">
                VO
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-[11px] font-semibold text-white">
                  Vybeofficial <span className="text-zinc-500 font-normal">· @vybeofficial</span>
                </p>
                <p className="text-[10px] flex items-center gap-1.5 font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span>Focus Active</span>
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-7 pb-16 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Security</h1>
              <p className="text-xs sm:text-sm text-zinc-400">
                Two-factor authentication, passkeys, and active device sessions.
              </p>
            </div>
            <button
              onClick={() => router.push('/settings')}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>
          </div>

          {/* Mobile Search */}
          <div className="relative md:hidden">
            <SearchIcon className="w-3.5 h-3.5 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search settings..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
            />
          </div>

          {/* Two-Column Command Center Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT / MAIN CONTROLS */}
            <div className="lg:col-span-8 space-y-5">
              {/* 1. TWO-FACTOR AUTHENTICATION (2FA) */}
              {show2FA && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-5">
                  <div className="flex items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/25 text-violet-300 flex items-center justify-center shrink-0">
                        <ShieldCheckIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm sm:text-base font-bold text-white">Two-Factor Authentication (2FA)</h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Score currently <span className="font-semibold text-white">{securityScore}/100</span>
                          {twoFactorEnabled
                            ? ' · Protected with secondary verification.'
                            : ' · Enable for an instant +18 security boost.'}
                        </p>
                      </div>
                    </div>
                    <ToggleSwitch
                      checked={twoFactorEnabled}
                      onChange={handleToggle2FA}
                      label="Two-Factor Authentication"
                    />
                  </div>

                  {/* Selectable 2FA Methods */}
                  <div
                    className={`space-y-3 pt-4 border-t border-white/[0.07] transition-opacity ${
                      twoFactorEnabled ? 'opacity-100' : 'opacity-80'
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Verification Method
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {(
                        [
                          {
                            id: 'app',
                            title: 'Authenticator App',
                            badge: 'Recommended',
                            desc: 'TOTP via 1Password, Authy, or Google',
                          },
                          {
                            id: 'fido2',
                            title: 'Security Key',
                            badge: 'FIDO2',
                            desc: 'Physical USB / NFC hardware key',
                          },
                          {
                            id: 'sms',
                            title: 'SMS Backup',
                            badge: 'Fallback',
                            desc: 'One-time codes via verified phone',
                          },
                        ] as { id: TwoFactorMethod; title: string; badge: string; desc: string }[]
                      ).map((method) => {
                        const selected = twoFactorMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => {
                              setTwoFactorMethod(method.id);
                              notify(`Selected ${method.title} for 2FA`);
                            }}
                            className={`text-left p-3.5 rounded-2xl border transition-all ${
                              selected
                                ? 'bg-violet-600/15 border-violet-400/45 shadow-[0_0_20px_rgba(124,58,237,0.16)]'
                                : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.08]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-xs font-bold text-white">{method.title}</span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                                  selected ? 'bg-violet-500/30 text-violet-200' : 'bg-white/[0.07] text-zinc-400'
                                }`}
                              >
                                {method.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-zinc-400 leading-snug">{method.desc}</p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5 bg-white/[0.025] border border-white/[0.07]">
                      <div className="flex items-center gap-2.5">
                        <KeyIcon className="w-4 h-4 text-amber-300 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-white">Backup Recovery Codes</p>
                          <p className="text-[11px] text-zinc-400">
                            {backupCodesSaved
                              ? '8 single-use codes saved & ready'
                              : 'Generate single-use emergency codes (+6 score)'}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowCodesModal(true)}
                        className="px-3.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-violet-600 border border-white/[0.1] hover:border-transparent text-xs font-semibold text-white transition-all"
                      >
                        {backupCodesSaved ? 'View Codes' : 'Setup Codes'}
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* 2. PASSKEYS & BIOMETRICS */}
              {showPasskeys && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 flex items-center justify-center shrink-0">
                        <FingerprintIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm sm:text-base font-bold text-white">Passkeys &amp; Biometrics</h2>
                        <p className="text-xs text-zinc-400">
                          Phishing-resistant sign-in with Touch ID, Face ID, or hardware keys.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowPasskeyModal(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.65)] transition-all"
                    >
                      <PlusIcon className="w-3.5 h-3.5" />
                      <span>Add Passkey</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {passkeys.length === 0 ? (
                      <p className="py-6 text-center text-xs text-zinc-500">No passkeys registered yet.</p>
                    ) : (
                      passkeys.map((pk) => (
                        <div
                          key={pk.id}
                          className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.12] transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-white/[0.05] text-violet-300 flex items-center justify-center shrink-0">
                              <FingerprintIcon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-semibold text-white truncate">{pk.name}</p>
                              <p className="text-[11px] text-zinc-400 truncate">
                                {pk.platform} · Last used {pk.lastUsed}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeletePasskey(pk.id, pk.name)}
                            aria-label={`Delete ${pk.name}`}
                            className="p-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-zinc-400 hover:text-rose-300 border border-white/[0.07] hover:border-rose-500/30 transition-all shrink-0"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              )}

              {/* 3. ACTIVE SESSIONS */}
              {showSessions && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-white">Active Sessions ({sessions.length})</h2>
                      <p className="text-xs text-zinc-400">
                        Click any session row to inspect IP, OS, and encryption details.
                      </p>
                    </div>
                    <button
                      onClick={handleSignOutOthers}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-semibold text-rose-300 transition-colors"
                    >
                      <LogOutIcon className="w-3.5 h-3.5" />
                      <span>Sign out all other devices</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {sessions.map((session) => {
                      const isExpanded = expandedSessionId === session.id;
                      const DeviceIcon = session.type === 'laptop' ? LaptopIcon : SmartphoneIcon;
                      return (
                        <div
                          key={session.id}
                          className="rounded-2xl bg-white/[0.025] border border-white/[0.08] overflow-hidden transition-colors hover:border-white/[0.14]"
                        >
                          <div
                            onClick={() => setExpandedSessionId(isExpanded ? null : session.id)}
                            className="p-4 flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] text-zinc-300 flex items-center justify-center shrink-0">
                                <DeviceIcon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-white truncate">
                                  {session.device} · {session.client}
                                </p>
                                <p className="text-xs text-zinc-400 truncate">
                                  {session.location} · {session.lastActive}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {session.isCurrent ? (
                                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[11px] font-semibold text-emerald-300">
                                  This device
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRevokeSession(session.id, `${session.device} · ${session.client}`);
                                  }}
                                  className="px-3.5 py-1 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-[11px] font-semibold text-rose-300 transition-colors"
                                >
                                  Revoke
                                </button>
                              )}
                              <ChevronDownIcon
                                className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180 text-violet-300' : ''
                                }`}
                              />
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="px-4 pb-4 pt-3 border-t border-white/[0.06] bg-black/25 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                                  IP Address (Masked)
                                </p>
                                <p className="font-mono text-zinc-200 mt-0.5">{session.ipMasked}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-zinc-500">OS &amp; Client</p>
                                <p className="text-zinc-200 mt-0.5">{session.osVersion}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-zinc-500">Encryption</p>
                                <p className="text-emerald-300 mt-0.5 flex items-center gap-1">
                                  <LockIcon className="w-3 h-3" /> {session.encryption}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-zinc-500">Signed In</p>
                                <p className="text-zinc-200 mt-0.5">{session.signedInAt}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 4. LOGIN PROTECTION & RECENT ACTIVITY LOG */}
              {showProtection && (
                <section className="rounded-3xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.07]">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center">
                        <ShieldIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm sm:text-base font-bold text-white">Login Protection</h2>
                        <p className="text-xs text-zinc-400">Proactive safeguards for unusual sign-in patterns.</p>
                      </div>
                    </div>

                    <div className="divide-y divide-white/[0.06]">
                      <div className="py-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">Unrecognized Login Alerts</p>
                          <p className="text-xs text-zinc-400">
                            Get instant notifications for logins from new devices or cities.
                          </p>
                        </div>
                        <ToggleSwitch
                          checked={loginAlerts}
                          onChange={(v) => {
                            setLoginAlerts(v);
                            notify(`Unrecognized Login Alerts ${v ? 'enabled' : 'disabled'}`);
                          }}
                          label="Unrecognized Login Alerts"
                        />
                      </div>
                      <div className="py-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">Require 2FA for Sensitive Actions</p>
                          <p className="text-xs text-zinc-400">
                            Re-verify before exporting data, changing email, or revoking keys.
                          </p>
                        </div>
                        <ToggleSwitch
                          checked={require2faSensitive}
                          onChange={(v) => {
                            setRequire2faSensitive(v);
                            notify(`Sensitive action verification ${v ? 'enabled' : 'disabled'}`);
                          }}
                          label="Require 2FA for Sensitive Actions"
                        />
                      </div>
                      <div className="pt-4 pb-1 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">Suspicious IP Auto-Lock</p>
                          <p className="text-xs text-zinc-400">
                            Temporarily pause sign-ins after 5 failed attempts from unknown IPs.
                          </p>
                        </div>
                        <ToggleSwitch
                          checked={suspiciousIpLock}
                          onChange={(v) => {
                            setSuspiciousIpLock(v);
                            notify(`Suspicious IP Auto-Lock ${v ? 'enabled' : 'disabled'}`);
                          }}
                          label="Suspicious IP Auto-Lock"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Compact Timeline of Recent Security Events */}
                  <div className="pt-4 border-t border-white/[0.07] space-y-3">
                    <div className="flex items-center gap-2">
                      <ActivityIcon className="w-4 h-4 text-violet-400" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Recent Activity Log</h3>
                    </div>
                    <div className="divide-y divide-white/[0.05] rounded-2xl bg-black/25 border border-white/[0.06] overflow-hidden">
                      {events.map((ev) => (
                        <div key={ev.id} className="px-4 py-3 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">{ev.title}</p>
                            <p className="text-[11px] text-zinc-400 truncate">{ev.detail}</p>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="hidden sm:inline text-[10px] text-zinc-500">{ev.time}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                                ev.status === 'Verified'
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25'
                                  : ev.status === 'Alert'
                                  ? 'bg-rose-500/15 text-rose-300 border-rose-400/25'
                                  : 'bg-violet-500/15 text-violet-200 border-violet-400/25'
                              }`}
                            >
                              {ev.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {!show2FA && !showPasskeys && !showSessions && !showProtection && (
                <div className="rounded-3xl p-12 bg-white/[0.025] border border-white/[0.08] text-center space-y-2">
                  <SearchIcon className="w-8 h-8 text-zinc-600 mx-auto" />
                  <p className="text-sm font-semibold text-white">No security controls match &ldquo;{searchQuery}&rdquo;</p>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-violet-400 hover:text-violet-300 font-medium"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT STICKY RAIL: Live Security Health & Score Ring */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              {/* Score Ring Card */}
              <div className="rounded-3xl p-6 bg-gradient-to-br from-violet-600/15 via-white/[0.025] to-indigo-600/10 border border-white/[0.09] backdrop-blur-2xl shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Security Health</h3>
                    <p className="text-[11px] text-zinc-400">Real-time account posture</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${scoreMeta.badgeClass}`}>
                    {scoreMeta.label}
                  </span>
                </div>

                {/* Animated SVG Progress Ring */}
                <div className="flex flex-col items-center py-2">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 112 112">
                      <circle cx="56" cy="56" r={ringRadius} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
                      <circle
                        cx="56"
                        cy="56"
                        r={ringRadius}
                        stroke={scoreMeta.stroke}
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        strokeLinecap="round"
                        className="transition-all duration-700 ease-out"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <p className="text-3xl font-extrabold text-white tracking-tight">{securityScore}</p>
                      <p className="text-[10px] font-medium text-zinc-400 -mt-0.5">out of 100</p>
                    </div>
                  </div>
                </div>

                {/* Quick Security Wins Checklist */}
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Quick Wins</p>
                  {quickWins.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {item.done ? (
                          <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                            <CheckIcon className="w-3 h-3" />
                          </span>
                        ) : (
                          <span className="w-5 h-5 rounded-full bg-amber-500/15 text-amber-300 flex items-center justify-center shrink-0">
                            <AlertTriangleIcon className="w-3 h-3" />
                          </span>
                        )}
                        <span
                          className={`text-xs truncate ${
                            item.done ? 'text-zinc-400 line-through' : 'text-zinc-200 font-medium'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      {item.done ? (
                        <span className="text-[10px] font-bold text-emerald-300 shrink-0">Done</span>
                      ) : (
                        <button
                          onClick={item.action}
                          className="px-2.5 py-1 rounded-lg bg-violet-600/80 hover:bg-violet-500 text-[10px] font-bold text-white transition-colors shrink-0"
                        >
                          Fix {item.bonus}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Account Recovery Summary */}
              <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/[0.08] backdrop-blur-2xl space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Account Recovery</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MailIcon className="w-4 h-4 text-violet-300 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">Recovery Email</p>
                        <p className="text-[11px] text-zinc-400 truncate">v***@vybe.social</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold shrink-0">
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <PhoneIcon className="w-4 h-4 text-cyan-300 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">Recovery Phone</p>
                        <p className="text-[11px] text-zinc-400 truncate">+91 ••••• ••419</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold shrink-0">
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* BACKUP RECOVERY CODES MODAL */}
      {showCodesModal && (
        <div
          onClick={() => setShowCodesModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#0d0d16] border border-white/[0.12] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Backup Recovery Codes</h3>
                <p className="text-[11px] text-zinc-400">Each code can be used once if you lose access to 2FA.</p>
              </div>
              <button
                onClick={() => setShowCodesModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {recoveryCodes.map((code) => (
                  <div
                    key={code}
                    className="py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/[0.08] font-mono text-xs font-semibold text-violet-200 text-center tracking-wider"
                  >
                    {code}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleCopyCodes}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-xs font-semibold text-white transition-all"
                >
                  <CopyIcon className="w-3.5 h-3.5" />
                  <span>Copy All</span>
                </button>
                <button
                  onClick={handleDownloadCodes}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-semibold text-white transition-colors"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  <span>Download .txt</span>
                </button>
              </div>
              <button
                onClick={handleRegenerateCodes}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <RefreshIcon className="w-3.5 h-3.5" />
                <span>Regenerate new codes</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD PASSKEY MODAL (Simulated Biometric Pulse) */}
      {showPasskeyModal && (
        <div
          onClick={() => !isScanningBiometric && setShowPasskeyModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#0d0d16] border border-white/[0.12] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Register New Passkey</h3>
                <p className="text-[11px] text-zinc-400">Bind a biometric or hardware security key.</p>
              </div>
              <button
                disabled={isScanningBiometric}
                onClick={() => setShowPasskeyModal(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white disabled:opacity-40"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRegisterPasskey} className="p-6 space-y-5">
              <div className="flex flex-col items-center justify-center py-2">
                <div
                  className={`w-16 h-16 rounded-2xl bg-violet-600/20 border border-violet-400/40 text-violet-300 flex items-center justify-center ${
                    isScanningBiometric ? 'animate-bio' : ''
                  }`}
                >
                  <FingerprintIcon className="w-8 h-8" />
                </div>
                <p className="text-xs text-zinc-400 mt-3 text-center">
                  {isScanningBiometric
                    ? 'Verifying biometric signature...'
                    : 'Name this device passkey to add it to your account.'}
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1.5">Passkey Name</label>
                <input
                  type="text"
                  value={passkeyNameDraft}
                  onChange={(e) => setPasskeyNameDraft(e.target.value)}
                  disabled={isScanningBiometric}
                  placeholder="e.g., iPhone 16 Pro Face ID"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-400/50"
                />
              </div>

              <button
                type="submit"
                disabled={isScanningBiometric}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 disabled:opacity-60 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(124,58,237,0.65)] transition-all"
              >
                {isScanningBiometric ? 'Scanning...' : 'Register Passkey'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#10101a]/95 border border-white/15 backdrop-blur-xl px-4 py-2.5 text-xs font-medium text-white shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_#8B5CF6]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
