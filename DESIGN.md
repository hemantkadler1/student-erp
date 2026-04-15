# Design Brief

## Direction

Student ERP — clean, modern, mobile-first academic interface for tracking attendance, fees, assignments, and exam results.

## Tone

Minimal, purpose-driven, informational—every pixel serves hierarchy and clarity, no decorative distraction. Academic context demands restraint and legibility.

## Differentiation

Status-indicator color system (success/warning/destructive) provides semantic feedback without interference; bottom navigation anchors mobile-first experience with persistent context awareness.

## Color Palette

| Token          | OKLCH            | Role                    |
| -------------- | ---------------- | ----------------------- |
| background     | 0.99 0.005 260   | Light off-white base    |
| foreground     | 0.15 0.01 260    | Text, high contrast     |
| card           | 1.0 0.0 0        | Card surfaces, pure     |
| primary        | 0.45 0.2 265     | Indigo CTA, focus ring  |
| accent         | 0.72 0.15 85     | Amber warnings, alerts  |
| success        | 0.6 0.18 150     | Emerald positive states |
| destructive    | 0.55 0.22 25     | Red errors, deletions   |
| border         | 0.9 0.01 260     | Subtle dividers         |

## Typography

- **Display**: Space Grotesk — section headings, student name, module titles, 3xl–5xl weights bold
- **Body**: Figtree — body text, labels, data values, regular/semibold, text-sm to text-base
- **Scale**: Hero `text-4xl font-bold tracking-tight`, h2 `text-2xl font-bold`, label `text-xs font-semibold uppercase`, body `text-base`

## Elevation & Depth

Card stack model: background → cards (1–2px subtle shadow) → interactive elements (shadow-md on hover). No layering, no glassmorphism—flat clarity with soft elevation cues.

## Structural Zones

| Zone       | Background | Border        | Notes                              |
| ---------- | ---------- | ------------- | ---------------------------------- |
| Header     | card       | border-b      | Student name, profile avatar       |
| Content    | background | —             | Tab sections rotate seamlessly     |
| Footer Nav | card       | border-t      | 5 rounded icon buttons, persistent |

## Spacing & Rhythm

Gap sections: 2rem (6) between major zones, 1rem (4) within cards, 0.5rem (2) micro-spacing. Card padding: 1.5rem (6). Consistent rhythm creates predictable flow on small screens.

## Component Patterns

- **Buttons**: rounded-2xl, primary indigo, hover darkens 5%, semibold text, 3rem height on mobile
- **Cards**: rounded-2xl, white/card bg, subtle shadow, 1.5rem padding, stacked on mobile, grid on tablet
- **Badges**: inline status indicators (present/absent/pending/paid/overdue), rounded-full, semantic colors, text-xs
- **Nav Bar**: 5 icon buttons at bottom, 4rem fixed height, rounded-t-3xl, active state indigo
- **Inputs**: rounded-lg, light grey border, focus ring primary

## Motion

- **Entrance**: Tabs fade-in 150ms ease-out, no overshoot
- **Hover**: Button shadow elevate, text darken 10%, 200ms smooth
- **Decorative**: None—motion is functional only

## Constraints

- Mobile-first: design all components 375px wide first, scale up
- No animations beyond fade/elevation—motion budget is zero
- Status colors fixed: emerald (success), amber (warning), red (error) across all modules
- Rounded corners: 2xl on cards/nav/buttons, lg on inputs, full on badges

## Signature Detail

Semantic status badges (Paid/Pending/Overdue, Present/Absent) use inherent color meaning (green/amber/red) with light backgrounds on light mode, dark overlays on dark mode—a pattern that scales across all features and improves accessibility without adding visual noise.
