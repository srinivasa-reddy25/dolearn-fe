# 🗺️ Animated Roadmap Page

An interactive, vertically-scrolling animated roadmap that visualizes user progress through learning levels with a futuristic design.

## ✨ Features

### Core Layout & Flow
- **Curved Vertical Path**: A winding SVG path that runs from top to bottom, creating a natural progression flow
- **Pin Markers**: 3D-style location pins for each level with status indicators
- **Walking Animation**: Animated human silhouette that walks along the path as you scroll
- **Auto-scroll**: Automatically centers on the user's current level when the page loads
- **Smooth Animations**: Framer Motion-powered transitions and scroll-based animations

### Interactive Behaviors

#### Scroll-Triggered Animations
- Road path animates in with a drawing effect
- Markers fade and slide into view as you scroll
- Current level marker pulses with a glowing effect
- Smooth spring-based scroll progress tracking

#### Progress States
- **Completed**: Gray to black gradient with checkmark ✓
- **Current**: White to gray gradient with glowing pulse animation
- **Locked**: Dimmed with lock icon 🔒

#### User Interactions
- **Hover Effects**: Markers scale up on hover
- **Click Action**: Opens a detailed modal with:
  - Level description
  - Tasks to complete
  - Learning resources
  - Action buttons (Start Learning / Mark Complete)
- **Sound Toggle**: Enable/disable ambient background sounds

#### Visual Effects
- Parallax background with geometric lines
- Smooth spring animations for scrolling
- Gradient backgrounds for completed levels
- Pulsating glow effects for active levels

### UI Components

#### Header (Sticky)
- Journey title
- Progress percentage indicator
- Sound toggle button
- Full-width progress bar with animated fill

#### Level Markers
- Pin-style 3D markers
- Status-based coloring
- Animated glow for current level
- Info cards on the side showing:
  - Level number
  - Topic name
  - Progress indicator

#### Modal (Level Details)
- Full description
- Checklist of tasks
- Resource cards (Video/Reading/Project)
- Action buttons
- Smooth open/close animations

#### Scroll to Top Button
- Appears when scrolled down
- Smooth scroll back to top
- Floating action button style

## 🎨 Design System

### Typography
All text uses the **Orbitron** font family:
- Page Title: 800 weight, 3-5rem
- Subheadings: 700 weight, 1.2rem
- Body Text: 500 weight, 1rem
- Buttons: 600 weight, 1.1rem

### Color Palette
- Background: `#c4c4c4`
- Navbar: `#cacaca`
- Text: `#000000`
- Cards: `#c4c4c4`
- Borders: `#000000`
- Completed: Black gradient
- Current: White to gray gradient
- Locked: Gray

### Animations
- **Entrance**: Fade + Scale (0.5s)
- **Scroll**: Spring-based smoothing
- **Hover**: Scale 1.2x
- **Glow**: 2s infinite pulse
- **Walking**: 0.6s leg/arm swing loop

## 🔧 Technical Implementation

### Dependencies
- **Next.js 15**: React framework
- **Framer Motion 12**: Animation library
- **React 19**: UI library
- **Tailwind CSS 4**: Styling

### Key Framer Motion Features Used
- `useScroll`: Track scroll progress
- `useTransform`: Map scroll to animations
- `useSpring`: Smooth scroll movements
- `motion.div`: Animated components
- `whileInView`: Scroll-triggered animations
- `animate`: Looping animations

### Performance Optimizations
- `viewport={{ once: true }}`: Animations trigger once
- Spring damping for smooth performance
- SVG paths for efficient rendering
- Ref-based auto-scrolling

## 📱 Responsive Design
- Mobile-first approach
- Curved path adjusts to screen size
- Cards stack on mobile
- Touch-friendly tap targets
- Smooth mobile scrolling

## 🎯 User Experience

### First Visit
1. Page loads with header animation
2. Auto-scrolls to current level (Level 5 by default)
3. Current level pulses to draw attention
4. Walking character is positioned at progress

### Scrolling
1. User scrolls down/up naturally
2. Walking character moves along the path
3. Markers animate into view
4. Background parallax creates depth

### Level Interaction
1. Hover over marker (scales up)
2. Click to open modal
3. View details, tasks, and resources
4. Take action (Start/Complete)
5. Close modal or click outside

### Progress Tracking
- Header shows percentage
- Progress bar fills gradually
- Completed levels change color
- Current level glows

## 🚀 Future Enhancements

### Planned Features
- Background ambient sound effects
- Level completion animations
- Achievement badges
- Share progress functionality
- Download roadmap as PDF
- Custom level themes
- Dark mode toggle
- Multi-language support

### Advanced Interactions
- Drag to scroll
- Gesture controls on mobile
- Voice navigation
- Keyboard shortcuts
- Confetti on completion

## 🔗 Integration

### API Endpoints Needed
```typescript
GET /api/roadmap/levels - Fetch user's learning levels
GET /api/roadmap/progress - Get current progress
POST /api/roadmap/complete - Mark level as complete
GET /api/roadmap/level/:id - Get level details
```

### State Management
Currently uses local state. Can be upgraded to:
- Redux for global state
- React Query for API caching
- Context API for theme/user data

## 📖 Usage

### Basic
Navigate to `/roadmap` to see the animated learning journey.

### Customization
Edit the `levels` array to customize:
- Number of levels
- Level titles and topics
- Status for each level
- Tasks and resources

### Theming
All colors follow the design system defined in `globals.css` and can be customized through Tailwind configuration.

## 🐛 Known Issues
None currently. Report issues if found.

## 📝 License
Part of the Pathly AI platform.

