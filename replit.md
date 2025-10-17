# The Maker's Code: Iron Man Cinematic Portfolio

## Overview
A futuristic, cinematic portfolio website for **Aditya Yadav**, a B.Tech CSE (AI) student and aspiring AI engineer. The site is inspired by Tony Stark's Iron Man HUD interface, featuring holographic panels, glowing neon elements, and smooth animations.

**Live URL**: Your Replit deployment URL will appear here once published

## Project Status
✅ **Complete MVP** - All 5 cinematic scenes implemented and tested
- Full-screen Arc Reactor hero section with particle animations
- Blueprint about section with glowing edge-lit profile
- Workshop projects section with 3 mission cards
- Network timeline with experience and education
- Command Center contact form with working backend

## Features

### 🎨 Design
- **Theme**: Iron Man Lab Console aesthetic
- **Colors**: 
  - Jet Black (#04040A) backgrounds
  - Neon Cyan (#00F0FF) primary accents
  - Arc Reactor Blue (#009DFF) interactive elements
  - Metallic Silver (#CFD8DC) text
  - Stark Red (#D32F2F) highlights
- **Typography**: Orbitron (headings) + Poppins (body)
- **Effects**: Glassmorphism, glow halos, smooth animations

### 🎬 Five Cinematic Scenes

1. **Scene 1 - The Arc Reactor (Hero)**
   - Full-screen animated Arc Reactor with particle background
   - Cinematic text reveal: "Every Algorithm Has an Author"
   - CTA buttons for projects and resume

2. **Scene 2 - The Blueprint (About)**
   - Split layout with glowing profile image
   - Personal story and journey in AI
   - Link to first Colab mission

3. **Scene 3 - The Workshop (Projects)**
   - 3 Mission Cards with glassmorphic styling:
     - MISSION 01: Face Recognition Attendance System
     - MISSION 02: Neural Network Lab
     - MISSION 03: Machine Learning Mini Projects
   - Hover glow effects and tech stack badges

4. **Scene 4 - The Network (Timeline)**
   - Experience: VaultofCodes, Oasis Infobyte
   - Education: University of Lucknow, Intellipaat × IIT Indore
   - Glowing timeline nodes with parallax animation

5. **Scene 5 - Command Center (Contact)**
   - Glassmorphic contact form
   - Real-time form validation
   - Backend API integration for message submission

### 🛠 Technical Stack

**Frontend:**
- React with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- TanStack Query for data fetching
- Wouter for routing
- Custom particle background with Canvas API

**Backend:**
- Express.js server
- Zod validation for form data
- In-memory storage for contact messages
- RESTful API endpoint: POST /api/contact

## Architecture

```
client/
├── src/
│   ├── components/
│   │   ├── ParticleBackground.tsx    # Animated particle grid
│   │   ├── HeroSection.tsx           # Scene 1: Arc Reactor
│   │   ├── AboutSection.tsx          # Scene 2: Blueprint
│   │   ├── ProjectsSection.tsx       # Scene 3: Workshop
│   │   ├── ProjectCard.tsx           # Individual mission cards
│   │   ├── ExperienceSection.tsx     # Scene 4: Network
│   │   ├── TimelineNode.tsx          # Timeline components
│   │   └── ContactSection.tsx        # Scene 5: Contact form
│   ├── pages/
│   │   └── Portfolio.tsx             # Main portfolio page
│   └── index.css                     # Iron Man theme colors
│
server/
├── routes.ts                         # API endpoints
└── storage.ts                        # In-memory data storage

shared/
└── schema.ts                         # Shared TypeScript types
```

## API Endpoints

### POST /api/contact
Submit a contact form message.

**Request:**
```json
{
  "name": "string (required)",
  "email": "string (valid email required)",
  "message": "string (min 10 chars required)"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Message received successfully! I'll get back to you soon."
}
```

## Recent Changes (Oct 17, 2025)
- ✅ Created complete Iron Man-themed portfolio design
- ✅ Implemented all 5 cinematic scenes with animations
- ✅ Added particle background with Canvas API
- ✅ Built glassmorphic mission cards with hover effects
- ✅ Created timeline with glowing nodes
- ✅ Implemented working contact form with backend
- ✅ Tested end-to-end functionality with Playwright

## Next Steps (Future Enhancements)

### Placeholder Updates Needed
- [ ] Add real resume PDF link to "Access Resume" button
- [ ] Update "Open Notebook" links with actual Google Colab URLs
- [ ] Add real "First Colab Mission" link in About section

### Potential Features
- [ ] Add email notification service (Nodemailer/SendGrid) for contact form
- [ ] Implement smooth parallax scrolling effects
- [ ] Add more interactive animations on scroll
- [ ] Create admin panel to view contact messages
- [ ] Add blog/articles section styled as mission logs
- [ ] Implement 3D Arc Reactor model with Three.js
- [ ] Add sound effects (JARVIS-style HUD beeps)
- [ ] Add downloadable resume generation
- [ ] Implement analytics tracking

## User Preferences
- **Design**: Futuristic sci-fi aesthetic with Iron Man HUD inspiration
- **Animations**: Smooth, cinematic, not overwhelming
- **Content Focus**: AI/ML projects, computer vision, deep learning
- **Target Audience**: Recruiters, collaborators, tech enthusiasts

## Development Notes
- Portfolio uses dark mode exclusively (no light mode toggle)
- Smooth scroll behavior enabled for navigation
- All animations use Framer Motion for consistency
- Responsive design tested at mobile (375px) and desktop viewports
- Contact messages stored in-memory (data resets on server restart)

## Testing
Last tested: Oct 17, 2025
- ✅ All sections render correctly
- ✅ Animations work smoothly
- ✅ Contact form submits successfully
- ✅ Responsive design works on mobile
- ✅ Backend API responds correctly
- ✅ Form validation works properly

## Credits
**Created for**: Aditya Yadav
**Design Inspiration**: Tony Stark's Iron Man HUD interface
**Built with**: React, TypeScript, Tailwind CSS, Framer Motion
**Theme**: "Not just building AI — crafting the story behind it."
