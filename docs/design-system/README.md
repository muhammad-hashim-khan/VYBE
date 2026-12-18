# VYBE Unified Design System

## 1. Brand Guidelines
VYBE is a **Responsible Social Media Platform** built around user-controlled discovery, content transparency, and consent-based collaboration.
- **Personality:** Premium, Modern, Creative, Intelligent, Trustworthy, Expressive, Minimalistic.
- **Visual Direction:** Dark-first surfaces, electric violet & blue accents, subtle 1px translucent borders, and restrained glassmorphism.

## 2. Color Palette
Defined in `packages/design-tokens/src/colors.ts`:
- **Primary Backgrounds:** `#050507` (deep black), `#0B0C10` (dark charcoal), `#14161F` (elevated surface).
- **Accents:** `#7C3AED` (electric violet), `#A855F7` (vivid purple), `#3B82F6` (electric blue).
- **Text:** `#F5F6FA` (primary), `#A1A6B8` (secondary), `#6B7280` (muted).
- **Semantic:** Success (`#10B981`), Warning (`#F59E0B`), Error (`#EF4444`), Info (`#3B82F6`).
- **Light Theme:** Future-compatible `lightColors` export included.

## 3. Typography Hierarchy
Defined in `packages/design-tokens/src/typography.ts` (`Inter` sans, `JetBrains Mono` mono):
- `display` (36/44), `pageHeading` (28/36), `sectionHeading` (20/28), `body` (16/24), `secondary` (14/20), `caption` (12/16), `label` (12/16), `button` (14/20).

## 4. Spacing, Radius & Layout
Defined in `packages/design-tokens/src/spacing.ts` and `radius.ts`:
- **Spacing Scale:** `4, 8, 16, 24, 32, 48, 64`
- **Breakpoints:** Mobile (`0`), Tablet (`768`), Laptop (`1024`), Desktop (`1280`)
- **Z-Index Layers:** `base (0)` -> `elevated (10)` -> `sticky (20)` -> `overlay (30)` -> `modal (40)` -> `popover (50)` -> `toast (60)` -> `tooltip (70)`.

## 5. Component Specifications
- **Web (`apps/web/src/components/ui/`):** `Button`, `IconButton`, `Input`, `Textarea`, `Checkbox`, `Radio`, `Switch`, `Select`, `Avatar`, `Badge`, `Tooltip`, `Divider`, `Skeleton`, `Progress`, `Card`, `GlassPanel`, `Modal`, `BottomSheet`, `Toast`, `Tabs`, `Breadcrumbs`, plus `AppShell`.
- **Mobile (`apps/mobile/src/components/ui/`):** `Button`, `Input`, `Checkbox`, `Switch`, `Avatar`, `Badge`, `Divider`, `Progress`, `Card`, plus `SafeScreen`.

## 6. Animation Guidelines
- **Web:** Framer Motion with `useReducedMotion()` support.
- **Mobile:** React Native Reanimated springs (`damping: 20, stiffness: 300`).

## 7. Web Design Guidelines
Responsive `AppShell` with persistent desktop sidebar (`lg:w-64`), sticky glass top bar, and max-width `1024px` (`max-w-5xl`) content container.

## 8. Mobile Design Guidelines
Respects `SafeAreaView` (`top`, `left`, `right`) via `SafeScreen`, native touch targets (`44px` minimum height), and platform-native `Switch` / `Pressable`.

## 9. Accessibility Guidelines
- WCAG AA contrast on dark surfaces (`#F5F6FA` on `#050507`).
- Visible `focus-visible` rings (`#8B5CF6`) on all interactive web controls.
- `prefers-reduced-motion: reduce` disables non-essential animations globally.
