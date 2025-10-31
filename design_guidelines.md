# REP HACKER Landing Page - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern SaaS platforms like Linear (clean typography, dark theme), Stripe (trust and clarity), and Vercel (technical sophistication). The design emphasizes technological authority while maintaining accessibility for both professionals and enterprises.

## Core Design Elements

### Color System
- **Primary Dark Background**: #0D1117 (main background)
- **Secondary Dark**: #161B22 (card backgrounds, sections)
- **Accent Blue**: #0B63F6 (CTAs, highlights, links)
- **Accent Blue Hover**: #0952D4 (interactive states)
- **Text Primary**: #E6EDF3 (headlines, primary text)
- **Text Secondary**: #8B949E (supporting text, descriptions)
- **Border/Divider**: #30363D (subtle separators)
- **Success Green**: #3FB950 (pricing highlights)

### Typography System
**Font Family**: Inter (primary), with Poppins as fallback
- **Hero Headline**: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- **Section Headlines**: text-3xl md:text-4xl lg:text-5xl, font-bold
- **Subsection Titles**: text-2xl md:text-3xl, font-semibold
- **Card Titles**: text-xl md:text-2xl, font-semibold
- **Body Text**: text-base md:text-lg, leading-relaxed
- **Small Text**: text-sm md:text-base
- **Micro Copy**: text-xs md:text-sm

### Layout System
**Spacing Units**: Use Tailwind spacing of 4, 8, 12, 16, 20, 24, 32 for consistent rhythm
- **Section Padding**: py-16 md:py-24 lg:py-32
- **Container Max Width**: max-w-7xl mx-auto px-6 md:px-8
- **Content Max Width**: max-w-4xl for text-heavy sections
- **Card Spacing**: gap-6 md:gap-8 lg:gap-12
- **Element Spacing**: space-y-6 md:space-y-8 for vertical rhythm

### Grid Systems
- **Feature Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Pricing Cards**: grid-cols-1 lg:grid-cols-2
- **Team Members**: grid-cols-1 md:grid-cols-2 lg:grid-cols-5
- **Stats/Problems**: grid-cols-1 md:grid-cols-3

## Component Library

### Navigation
Fixed header with blur backdrop (backdrop-blur-xl bg-[#0D1117]/80), including logo, navigation links (Home, Platform, Services, Pricing, Team, Contact), and dual CTAs (Login + Sign Up button).

### Hero Section
Full viewport height (min-h-screen) with gradient overlay background. Large hero image showing cybersecurity/hacking theme with subtle blue overlay (#0B63F6 at 10% opacity). Centered content with headline, subtitle, and dual primary CTAs ("For Professionals" solid blue, "For Companies" outlined). Include trust indicator below CTAs (e.g., "Trusted by 300+ security professionals").

### Problem-Solution Cards
Three-column grid on desktop, stacked on mobile. Each card with subtle border (#30363D), padding-8, rounded-xl. Include icon (warning/alert theme), headline, and description. Use red accent (#DC2626) for problem indicators, blue for solution highlights.

### Platform Features Section
Four feature cards in 2x2 grid (desktop), single column (mobile). Each card includes icon (top-aligned), title, description, and optional "Learn More" link. Use glow effect on hover (shadow-lg shadow-blue-500/20).

### Video Section
Centered content with headline above 16:9 video embed. Video container with rounded-2xl, overflow hidden, and subtle border. Include play button overlay if using thumbnail placeholder.

### Services Cards
Two-column grid showcasing Consulting and Pentesting. Each card elevated (bg-[#161B22]) with icon, title, detailed description, feature list with checkmarks, and "Contact Us" CTA.

### Pricing Cards
Two side-by-side pricing tiers with visual hierarchy. Professional plan (left, subtle border) and Enterprise plan (right, highlighted with blue border and "Popular" badge). Include price, billing frequency, feature list with checkmarks, and prominent CTA button. Add "Contact for custom solutions" text below.

### Team Section
Five-column grid (desktop), 2-column (tablet), single (mobile). Circular avatar images (w-32 h-32), name, role, and optional LinkedIn icon link. Use grayscale filter on images with color on hover.

### Contact Section
Two-column layout: left side with contact information (email, phone, website with icons), right side with simple contact form (Name, Email, Message fields) or additional contact methods. Include social proof element ("Response within 24 hours").

### Footer
Multi-column layout with: Company info + logo, Quick Links, Services, Contact Info, Newsletter signup. Include copyright and social media icons (LinkedIn, Twitter, GitHub).

## Animations & Interactions
- **Scroll Animations**: Fade-in with slight upward movement on section entry (use Intersection Observer)
- **Button Hover**: Scale-105, enhanced shadow, smooth transition-all duration-300
- **Card Hover**: Subtle lift (translate-y-1), increased shadow, border color shift
- **Hero Blur Buttons**: Use backdrop-blur-md and bg-white/10 for buttons on hero image
- **Minimal Motion**: Keep animations purposeful and professional—no excessive effects

## Images
- **Hero Background**: Large, high-impact image showing cybersecurity theme (hacker at computer, code visualization, or abstract digital security concept). Dark overlay with blue tint for text readability
- **Team Photos**: Professional headshots for all 5 team members (circular crop)
- **Service Icons**: Use Heroicons (shield-check, lock-closed, server, cpu-chip, academic-cap, chart-bar)
- **Feature Icons**: Custom colored icons representing AI (sparkles), hands-on learning (beaker), IoT security (device-mobile), career growth (trending-up)

## Responsive Behavior
- **Mobile (<768px)**: Single column, stacked sections, full-width CTAs, collapsed navigation (hamburger menu)
- **Tablet (768-1024px)**: 2-column grids where appropriate, balanced spacing
- **Desktop (>1024px)**: Full multi-column layouts, generous whitespace, hover states active

## Conversion Optimization
- **Multiple CTAs**: Strategic placement after hero, features, services, and pricing sections
- **Trust Signals**: Include certification logos, client count, years of experience throughout
- **Clear Value Proposition**: Each section reinforces core benefits (practical learning, AI personalization, career advancement)
- **Urgency Elements**: "Limited spots available" or "Early bird pricing" badges where appropriate
- **Social Proof**: Display testimonial quotes or success metrics if available