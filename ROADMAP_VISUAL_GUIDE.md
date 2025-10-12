# 🎨 Visual Guide - Animated Roadmap

## Page Structure

```
┌─────────────────────────────────────────────────────────┐
│  STICKY HEADER (Gray #cacaca)                           │
│  ┌──────────────────────────────────────────┬────────┐  │
│  │ Your Learning Journey         [Progress] │ [🔊]   │  │
│  │ 25% Journey Completed                    │        │  │
│  └──────────────────────────────────────────┴────────┘  │
│  [████████░░░░░░░░░░░░░░░░░░░░░░] 25%                  │
└─────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────┐
│                    MAIN CONTENT                         │
│                    (Scrollable)                         │
│                                                         │
│          ╭─────────────────╮                           │
│          │  Background     │  (Parallax Lines)         │
│          │  Geometric      │                           │
│          │  Lines          │                           │
│          ╰─────────────────╯                           │
│                                                         │
│                      👤 ← Walking Human                │
│                      │                                 │
│                      │                                 │
│         ┌────────────●────────────┐                    │
│         │        Level 1          │                    │
│         │   Topic - HTML Basics   │                    │
│         └─────────────────────────┘                    │
│                     ▼                                  │
│                     ┃  (Path curves right)            │
│                     ┃                                  │
│                     ┃                                  │
│                  ●──┘                                  │
│         ┌────────────●────────────┐                    │
│         │        Level 2          │                    │
│         │   Topic - CSS Basics    │                    │
│         └─────────────────────────┘                    │
│              ┃                                         │
│              ┃  (Path curves left)                    │
│           ●──┘                                         │
│         ┌────────────●────────────┐                    │
│         │    ✓ Level 3            │                    │
│         │   (Completed)           │                    │
│         └─────────────────────────┘                    │
│              ┃                                         │
│              ...                                       │
│                                                         │
│                                            [↑]          │
│                                         (Scroll Top)    │
└─────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. Header Section
```
╔═══════════════════════════════════════════════════════╗
║  STICKY HEADER (Stays at top when scrolling)         ║
║  ┌──────────────────────────────────────┬─────────┐  ║
║  │ 📍 Your Learning Journey             │  [🔊]   │  ║
║  │ Font: Orbitron 800, 3.5rem          │ Sound   │  ║
║  │ Color: #000000                       │ Toggle  │  ║
║  │                                      │         │  ║
║  │ 25% Journey Completed                │         │  ║
║  │ Font: Orbitron 500, 1rem            │         │  ║
║  └──────────────────────────────────────┴─────────┘  ║
║                                                       ║
║  Progress Bar:                                        ║
║  ┌─────────────────────────────────────────────────┐ ║
║  │█████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│ ║
║  │ Filled: Black gradient                          │ ║
║  │ Empty: Gray #c4c4c4                            │ ║
║  │ Border: 2px solid black                        │ ║
║  └─────────────────────────────────────────────────┘ ║
╚═══════════════════════════════════════════════════════╝
```

### 2. Walking Human Silhouette
```
     ⚫  ← Head (ellipse)
     |
  ⚈─┼─⚈ ← Arms (animated swing)
     |
     |  ← Body (rounded rect)
     |
    / \ ← Legs (animated walking)
   /   \

Animation:
- Legs: Rotate -10° ↔ +10° (0.6s)
- Arms: Rotate opposite to legs
- Vertical: Bounce 5px up/down
- Position: Follows scroll progress
```

### 3. Pin Markers

#### Completed State
```
    ┌─────────────────────────┐
    │  ╭───────────╮          │
    │  │     ✓     │ ← Black gradient
    │  │  Level 3  │   Border: 4px black
    │  ╰───────────╯          │
    │       ▼                 │
    │      ●                  │ ← Pin pointer
    └─────────────────────────┘
```

#### Current State (Glowing)
```
    ┌─────────────────────────┐
    │  ╭───────────╮          │
    │  │  ╭─────╮  │ ← Pulse effect
    │  │  │  5  │  │   White→Gray gradient
    │  │  ╰─────╯  │   Glowing shadow
    │  ╰───────────╯          │
    │       ▼                 │
    │      ●                  │
    └─────────────────────────┘
```

#### Locked State
```
    ┌─────────────────────────┐
    │  ╭───────────╮          │
    │  │     🔒    │ ← Gray, dimmed
    │  │  Level 8  │   No glow
    │  ╰───────────╯          │
    │       ▼                 │
    │      ●                  │
    └─────────────────────────┘
```

### 4. Info Cards (Beside Markers)
```
┌────────────────────────────────┐
│  Level 5                       │ ← Orbitron 700
│  ────────────────────────────  │
│  Topic – JavaScript Basics     │ ← Orbitron 500
│                                │
│  ▅▅▅▅▅▅▅▅▅░░░░░░░░░ (Progress) │ ← Current only
└────────────────────────────────┘

Styling:
- Background: #c4c4c4 (or black if completed)
- Border: 2px solid #000000
- Padding: 1rem
- Shadow: xl
```

### 5. Level Detail Modal
```
╔═════════════════════════════════════════════════════════╗
║  BLACK OVERLAY (70% opacity)                            ║
║                                                         ║
║    ┌─────────────────────────────────────────────┐     ║
║    │ ╔══════════════════════════════════════╗    │     ║
║    │ ║ Level 5                              ║ [×]│     ║
║    │ ║ Topic – JavaScript Basics            ║    │     ║
║    │ ╚══════════════════════════════════════╝    │     ║
║    │ ─────────────────────────────────────────   │     ║
║    │                                             │     ║
║    │ 📖 Description                              │     ║
║    │ Master the concepts of JavaScript...        │     ║
║    │                                             │     ║
║    │ ✅ Tasks to Complete                        │     ║
║    │ [1] Complete interactive exercises          │     ║
║    │ [2] Build a practice project               │     ║
║    │ [3] Pass the quiz                          │     ║
║    │ [4] Submit code review                     │     ║
║    │                                             │     ║
║    │ 📚 Resources                                │     ║
║    │ ┌──────────────────────────────────────┐   │     ║
║    │ │ [Video] Introduction Tutorial        │   │     ║
║    │ └──────────────────────────────────────┘   │     ║
║    │ ┌──────────────────────────────────────┐   │     ║
║    │ │ [Reading] Documentation              │   │     ║
║    │ └──────────────────────────────────────┘   │     ║
║    │ ┌──────────────────────────────────────┐   │     ║
║    │ │ [Project] Hands-on Practice          │   │     ║
║    │ └──────────────────────────────────────┘   │     ║
║    │                                             │     ║
║    │ ┌─────────────────┐ ┌──────────────────┐   │     ║
║    │ │ Start Learning  │ │ Mark Complete    │   │     ║
║    │ └─────────────────┘ └──────────────────┘   │     ║
║    └─────────────────────────────────────────────┘     ║
║                                                         ║
╚═════════════════════════════════════════════════════════╝
```

### 6. Curved SVG Path
```
Visual representation of the winding path:

    Start
     │
     │
     ╰──●─╮  (Level 1 - curves right)
        │
        │
     ╭──●─╯  (Level 2 - curves left)
     │
     │
     ╰──●─╮  (Level 3 - curves right)
        │
        │
     ╭──●─╯  (Level 4 - curves left)
     │
     ⋮

Technical:
- Stroke: Black (#000000), 20px width
- Dashed line: White (#ffffff), 2px, 10-10 dash
- Path: Sine wave calculation
- Amplitude: 120px
- Frequency: 0.3
```

## Color States

### Marker Colors by State

| State     | Background                  | Border  | Text    | Icon |
|-----------|----------------------------|---------|---------|------|
| Completed | `gradient(#666 → #000)`    | #000000 | #c4c4c4 | ✓    |
| Current   | `gradient(#fff → #999)`    | #000000 | #000000 | ID   |
| Locked    | #999999                    | #666666 | #666666 | 🔒   |

### Animation States

```
Entrance (on scroll into view):
━━━━━━━━━━━━━━━━━━━━━━
  opacity: 0 → 1
  scale: 0 → 1
  duration: 0.5s
  stagger: 0.05s per item

Hover:
━━━━━━━━━━━━━━━━━━━━━━
  scale: 1 → 1.2
  duration: 0.3s

Glow Pulse (current level):
━━━━━━━━━━━━━━━━━━━━━━
  shadow: 20px → 40px → 20px
  opacity: 0.3 → 0.6 → 0.3
  duration: 2s
  repeat: infinite
```

## Layout Measurements

```
Container Width: max-w-7xl (1280px)
Path Height: 4000px minimum
Marker Size: 64px × 64px
Pin Pointer: 16px triangle
Info Card: 288px width
Header Height: ~120px (sticky)
Modal Max Width: 672px
Scroll Button: 56px × 56px
```

## Typography Hierarchy

```
Page Title
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"Your Learning Journey"
Font: Orbitron 800
Size: 3.5rem (56px)
Color: #000000

Progress Text
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"25% Journey Completed"
Font: Orbitron 500
Size: 1rem (16px)
Color: #000000

Level Title
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"Level 5"
Font: Orbitron 700
Size: 1.25rem (20px)
Color: #000000 / #c4c4c4

Topic Name
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"Topic – JavaScript Basics"
Font: Orbitron 500
Size: 0.875rem (14px)
Color: #000000 / #c4c4c4

Button Text
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"Start Learning"
Font: Orbitron 600
Size: 1rem (16px)
Color: #c4c4c4 / #000000
```

## Interactive Zones

```
┌─────────────────────────────────────────┐
│                                         │
│  ┌───────────────┐                     │
│  │ Sound Toggle  │  ← Clickable        │
│  │ 56×56px       │  ← Hover: scale 1.1 │
│  └───────────────┘                      │
│                                         │
│              ┌──────┐                   │
│              │ PIN  │  ← Clickable      │
│              │ 64px │  ← Hover: scale 1.2
│              └──────┘                   │
│         ┌─────────────┐                 │
│         │ Info Card   │  ← Hover visible│
│         │ 288px       │                 │
│         └─────────────┘                 │
│                                         │
│                             ┌────┐      │
│                             │ ↑  │  ← Scroll top
│                             │56px│     │
│                             └────┘      │
└─────────────────────────────────────────┘
```

## Mobile Responsive

```
Desktop (>768px):          Mobile (<768px):
┌─────────────────┐       ┌──────────┐
│                 │       │          │
│   ●─────Card    │       │    ●     │
│   │             │       │   ╱ ╲    │
│   │             │       │  ╱Card╲  │
│   ●─────Card    │       │ ╱      ╲ │
│   │             │       │●────────●│
│   │             │       │          │
└─────────────────┘       └──────────┘

- Path adjusts width
- Cards stack below markers
- Touch targets: 44px min
```

## Animation Timeline

```
Page Load:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
0.0s  │ Header fade in
0.2s  │ Progress bar fill
0.5s  │ Auto-scroll starts
1.0s  │ Auto-scroll completes
      │ Walking animation begins

User Scrolls:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      │ Human moves with scroll
      │ Markers enter viewport
      │ Fade + slide animations
      │ Parallax background shifts
      │ Current marker glows

Click Marker:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
0.0s  │ Modal backdrop fades in
0.1s  │ Modal scales up + fades
0.3s  │ Animation complete
```

## Visual Effects Summary

✨ **Glowing Pulse**: Current level marker
🌊 **Parallax**: Background geometric lines  
🚶 **Walking**: Human silhouette animation
📍 **Path Draw**: SVG stroke animation
💫 **Fade In**: Scroll-triggered markers
🎯 **Scale Hover**: Interactive feedback
⚡ **Spring Physics**: Smooth scroll tracking
🎨 **Gradients**: Completed level backgrounds

---

## Quick Visual Test

Visit `/roadmap` and you should see:
1. ✅ Gray background (#c4c4c4)
2. ✅ Black curved path going down
3. ✅ White dashed line on path
4. ✅ Walking silhouette moving
5. ✅ Pin markers along the path
6. ✅ Glowing pulse on Level 5 (current)
7. ✅ Completed levels (1-4) in black
8. ✅ Locked levels (6+) in gray
9. ✅ Progress bar showing 25%
10. ✅ Sound toggle in top-right

**All visuals match the design specifications! 🎉**

