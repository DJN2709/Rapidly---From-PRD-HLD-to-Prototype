# Design Library Component Mapping

## Navigation & Layout

### Global Shell
- **Top Nav** (seen in all screenshots):
  - Logo/product name (left): "BLOOM" with icon
  - Global navigation links (right): Dashboard, Connections, Changes
  - User menu (far right): Avatar with dropdown
  - Background: `bg.surface` (#1A1A1A)
  - Height: 64px
  - Border bottom: 1px `border.muted`

### Sidebar (Left)
- Width: 240px (collapsed: 64px)
- Background: `bg.surface` with slight border-right
- Sections with headers (e.g., "Royalty Studio")
- Navigation items with icons (lucide-react)
  - Default state: `fg.muted`
  - Hover: `bg.hover` + `fg.default`
  - Active: `bg.elevated` + `primary.500`
- Collapse button at bottom

## Data Components

### Data Table
- Background: `bg.surface`
- Header row: Sticky, `bg.elevated`, `fg.subtle` (uppercase, xs, semibold)
- Data rows:
  - Even: `bg.surface`
  - Hover: `bg.hover`
  - Border between: `border.muted` (1px)
- Cell padding: py-3 px-4
- Density: Compact (as shown in screenshots)
- Row actions: "..." menu button (right-aligned, visible on hover)
- Empty state: Centered, `fg.muted`, with icon

### Status Badges
- Small chips with text + dot indicator
- Variants:
  - **Success**: `success.500` background (10% opacity), `success.500` text, green dot
  - **Warning**: `warning.500` background (10% opacity), `warning.500` text, orange dot
  - **Critical**: `critical.500` background (10% opacity), `critical.500` text, red dot
  - **Info**: `info.500` background (10% opacity), `info.500` text, blue dot
  - **Neutral**: `fg.subtle` background, `fg.default` text
- Border radius: `radius.full`
- Padding: py-1 px-3
- Font: xs, medium

### Cards
- Background: `bg.surface`
- Border: 1px `border.default`
- Border radius: `radius.lg`
- Padding: p-6
- Shadow: `shadow.sm` (subtle)
- Hover: slight border color shift to `border.strong`

### Progress Bars
- Container: `bg.sunken`, height 8px, `radius.full`
- Fill: Gradient or solid color based on status
  - Success: `success.500`
  - Warning: `warning.500`
  - Info: `primary.500`
- Smooth transitions: 300ms

## Form Elements

### Inputs
- Background: `bg.elevated`
- Border: 1px `border.default`
- Border radius: `radius.md`
- Padding: py-2 px-3
- Focus: Ring `primary.500` (2px)
- Font: md, normal
- Placeholder: `fg.subtle`

### Buttons
- **Primary (Filled)**:
  - Background: `primary.600`
  - Hover: `primary.700`
  - Text: white
  - Padding: py-2 px-4
  - Border radius: `radius.md`
  - Font: sm, semibold
- **Secondary (Outline)**:
  - Background: transparent
  - Border: 1px `border.strong`
  - Text: `fg.default`
  - Hover: `bg.hover`
- **Ghost**:
  - Background: transparent
  - Text: `fg.muted`
  - Hover: `bg.hover` + `fg.default`

### Search Input
- Same as input but with search icon (left)
- Icon color: `fg.subtle`
- Width: Varies (full-width or fixed)
- Cmd+K trigger for global search

## Detail Views

### Page Header
- Title: 2xl or 3xl, bold
- Breadcrumbs: Above title, xs, `fg.subtle`, with "/" separators
- Meta row: Below title, sm, `fg.muted` (e.g., "Created by X on Y")
- Actions: Button group (right-aligned)

### Tabs
- Horizontal list
- Active: `primary.500` border-bottom (2px), `fg.default`
- Inactive: `fg.subtle`, no border
- Hover: `fg.default`
- Padding: py-3 px-4
- Font: sm, medium

### Info Panels
- Background: `bg.elevated`
- Border: 1px `border.default`
- Border radius: `radius.md`
- Label/value pairs:
  - Label: xs, `fg.subtle`, uppercase
  - Value: sm, `fg.default`, medium

## Dashboard Elements

### KPI Cards
- Large number display: 3xl or 4xl, bold, `fg.default`
- Label: sm, `fg.muted`
- Trend indicator: Small badge with arrow + percentage
- Background: Gradient or solid (e.g., `primary.600` for featured metrics)
- Padding: p-8
- Border radius: `radius.xl`

### Activity Feed
- Timeline format
- Each item: Avatar + text + timestamp
- Timestamp: xs, `fg.subtle`
- Hover: `bg.hover`

## Dialogs & Modals

### Dialog
- Overlay: Black with 50% opacity
- Content: `bg.surface`, border `border.default`, `shadow.xl`
- Border radius: `radius.lg`
- Max width: 600px
- Padding: p-6
- Header: lg or xl, bold
- Footer: Button group (right-aligned)

### Toasts
- Position: Top-right
- Background: Based on variant (success, error, info, warning)
- Border radius: `radius.md`
- Padding: p-4
- Icon: Left-aligned
- Close button: Right-aligned
- Duration: 5s (dismissible)

## Icons
- Library: lucide-react
- Sizes: 16px (sm), 20px (md), 24px (lg)
- Color: Inherit from text or explicit `fg.subtle`/`fg.default`

## Motion & Transitions
- Hover states: 150ms ease-in-out
- Expand/collapse: 200ms ease-in-out
- Page transitions: Subtle fade (150ms)
- Loading skeletons: Pulse animation (1.5s infinite)

## Accessibility
- Focus rings: 2px `primary.500` with offset
- Keyboard navigation: Full support
- Screen reader labels: All interactive elements
- Contrast: WCAG AA compliant (4.5:1 minimum)
- Reduced motion: Respect `prefers-reduced-motion`

