# Design Brief — NovaMind AI

## Purpose & Tone
Premium tech showcase landing page for NovaMind AI, a conversational AI chatbot. Futuristic, minimalist, intentional. Emotional tone: cutting-edge, trustworthy, sophisticated. Every element serves clarity and premium presence.

## Visual Direction
Dark mode, near-black backgrounds (#0F0F23 ~ `0.09 0 0` OKLCH), vibrant cyan/electric blue accents. Glassmorphism on cards with subtle blur and transparency. Minimal rounded corners (6px). High contrast for readability. No heavy shadows; depth via layers and borders.

## Palette (Dark Mode)

| Token | OKLCH Value | Purpose |
|-------|-------------|---------|
| `--background` | `0.09 0 0` | Deep space black, page base |
| `--foreground` | `0.96 0 0` | Near-white, all text |
| `--card` | `0.13 0 0` | Card/section backgrounds |
| `--secondary` | `0.20 0 0` | Elevated structural bg |
| `--primary` | `0.60 0.21 260` | Vibrant cyan, primary CTA |
| `--accent` | `0.55 0.25 260` | Electric blue, highlights, live badge |
| `--border` | `0.22 0 0` | Subtle dividers, glass borders |
| `--destructive` | `0.62 0.21 22` | Error/warning red |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | Space Grotesk (700) | Headlines, hero text |
| Body | Inter | Body copy, descriptions, nav |
| Mono | Geist Mono | Stats, technical elements |

Type scale: 12/14/16/18/24/32/42/52px. Line height: 1.5 (body), 1.2 (display).

## Elevation & Structure
- **Navigation**: `glass` effect, `border-b` in `--border / 20%`. Sticky, no shadow.
- **Hero**: `hero-gradient` background. Live badge with `pulse-glow` animation (cyan box-shadow).
- **Cards** (stats, how-it-works): `glass` effect, `border` in `--border / 20%`. No shadow.
- **CTA buttons**: Primary (filled, `--primary` bg), Secondary (outline, `--border` + hover to `--primary / 20%`).
- **Footer**: Subtle divider, `--secondary` background.

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header/Nav | Glass with border-b | Fixed, docked, minimal |
| Hero | Gradient bg, prominent cyan | First impression |
| Stats | Grid of glass cards | Social proof |
| How it Works | 3-column grid, icons + text | Education |
| CTA section | Dark bg, centered text, button | Conversion |
| Footer | Subtle bg, links | Navigation anchor |

## Spacing & Rhythm
- **Container**: 1400px max-width, 2rem horizontal padding.
- **Sections**: 4–6rem vertical spacing.
- **Cards**: 1.5rem internal padding.
- **Text gap**: Consistent use of margin-bottom for rhythm.

## Component Patterns
- **Live Badge**: Inline element with `pulse-glow`, text "●  Live", `--accent` color.
- **Stat Card**: Flex column, icon above, value bold, label light.
- **CTA Button**: Primary (bg-primary, text-primary-foreground, rounded-md), Secondary (border, text-primary, hover:bg-primary/10).
- **Section Title**: Display font, 42–52px, `--foreground`.

## Motion & Animation
- **Entrance**: `fade-in` (0.6s) on sections, `slide-up` (0.5s) on cards.
- **Interaction**: `pulse-glow` on live badge (2s loop). Button hover: opacity shift + scale (0.3s).
- **No bounce** or playful motion; smooth, purposeful easing.

## Signature Detail
Cyan `pulse-glow` animation on the live badge creates the sense of active, real-time communication. This single detail differentiates the design from generic tech landings.

## Constraints
- No email signup (email disabled).
- Mobile-first responsive (sm/md/lg breakpoints).
- AA+ color contrast on all text.
- Max 2 font families for loading speed.
