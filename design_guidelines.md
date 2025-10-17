# Iron Man Cinematic Portfolio - Design Guidelines

## Design Approach
**Reference-Based Approach**: Inspired by Tony Stark's Iron Man HUD interface - a futuristic sci-fi control console with holographic panels, glowing neon elements, and cinematic storytelling.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Jet Black: `#04040A` (backgrounds, panels)
- Neon Cyan: `#00F0FF` (primary accent, glows)
- Arc Reactor Blue: `#009DFF` (interactive elements, highlights)
- Metallic Silver: `#CFD8DC` (text, borders)
- Stark Red: `#D32F2F` (CTAs, important highlights)

**Effects:** Glow halos, neon edge lighting, gradient overlays

### B. Typography

- **Headers/Titles**: Orbitron (tech-futuristic feel)
- **Body Text**: Inter or Poppins (clean readability)
- **Special Effects**: Typewriter animation for storytelling sections, cinematic fade-in credits style for hero text

### C. Layout System

**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm (p-4, m-8, gap-6, etc.)

**Section Structure (5 Cinematic Scenes):**
1. Full-screen hero with particle/reactor animation
2. Split layout (50/50) for About section
3. Card grid for Projects (Mission Cards)
4. Vertical timeline for Experience/Education
5. Centered glassmorphic contact form

### D. Component Library

**Glassmorphic Panels:**
- Background: `bg-black/20` with `backdrop-blur-lg`
- Border: `border border-cyan-500/30` with glow effect
- Hover: Intensify glow and slight scale transform

**Mission Cards (Projects):**
- Glass card with blue glow border
- Hover: Scale 1.02, increase glow intensity
- Include: Title, description, tech stack badges, CTA button
- Layout: Grid 3 columns desktop, 1 column mobile

**Buttons:**
- Primary: Neon cyan background with glow (`shadow-[0_0_20px_rgba(0,240,255,0.5)]`)
- Outline: Transparent with cyan border, blurred background when on images
- Hover: Pulse glow effect

**Timeline Nodes:**
- Glowing dot with expanding rings on scroll
- Connected by vertical cyan line
- Cards expand/glow on hover with parallax effect

**Contact Form:**
- Inputs with transparent background, cyan bottom border
- Focus state: Full border glow in arc reactor blue
- Glassmorphic container with terminal-style header

### E. Animations & Effects

**Hero Section:**
- Arc Reactor animation (pulsing glow, rotating particles)
- Cinematic text reveal: Fade-in with scale-up (0.95 → 1)
- Staggered animation for buttons

**Scroll-Triggered:**
- Fade-in-up for mission cards (Intersection Observer)
- Timeline nodes activate with scale + glow on scroll
- Parallax movement for background grid

**Interactive:**
- Hover glow intensification on all cards/buttons
- Typewriter effect for storytelling text in About section
- Smooth scroll navigation with ease-in-out

**Background:**
- Animated grid pattern with moving particles
- Subtle gradient overlays (dark to darker cyan)

## Content Structure

### Scene 1 - Arc Reactor Hero
- Full viewport height
- Animated reactor/particles background
- Centered cinematic text: "Every Algorithm Has an Author. I'm Aditya Yadav — teaching AI to see, think, and adapt."
- Two CTA buttons: "View Projects" (scroll) + "Access Resume" (link)

### Scene 2 - Blueprint About
- Left: Glowing blue silhouette photo with neon edge treatment
- Right: Story text with "Open My First Colab Mission" holographic button
- Background: Subtle circuit board pattern

### Scene 3 - Workshop Projects
**Three Mission Cards:**
1. Face Recognition Attendance (OpenCV, Firebase, 98% accuracy)
2. Neural Network Lab (TensorFlow, Keras, deep learning foundations)
3. ML Mini Projects (Scikit-learn, regression, clustering, decision trees)

Each card includes: Mission number, title, description, tech badges, "Open Notebook" CTA

### Scene 4 - Network Timeline
**Experience Nodes:**
- VaultofCodes (AI/Prompt Engineering Intern, Jun-Jul 2025)
- Oasis Infobyte (Data Science Intern, Sep-Oct 2025)

**Education Nodes:**
- University of Lucknow (B.Tech CSE AI, Expected 2027)
- Intellipaat × IIT Indore (AI & Data Science, In Progress)

### Scene 5 - Command Center Contact
- Glassmorphic form with header: "Let's build something extraordinary together."
- Input fields: Name, Email, Message
- Submit button: "Send Transmission →"
- Footer: "© 2025 Aditya Yadav — Built with curiosity, caffeine, and Stark energy."

## Images
- **Hero Section**: Animated Arc Reactor graphic or particle field (WebGL/Canvas animation)
- **About Section**: Glowing blue-edge silhouette photo of Aditya (left side, 40% width)
- No large static hero image - use animated reactor/particles instead

## Accessibility & Responsiveness
- Maintain dark theme throughout with high contrast cyan/white text
- Mobile: Stack all layouts to single column, reduce animation complexity
- Ensure glow effects don't reduce text readability
- Focus states clearly visible with cyan outline glow

## Technical Notes
- Smooth scroll behavior for navigation
- Lazy load animations (trigger on scroll into view)
- Optimize particle effects for performance
- Responsive breakpoints: mobile (<768px), tablet (768-1024px), desktop (>1024px)