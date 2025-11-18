# Design Guidelines for Jujars Mechanics Booking Website

## Design Approach
**Reference-Based Approach**: Drawing from modern service booking platforms like Booksy, Square Appointments, and automotive service leaders like Firestone Complete Auto Care. Focus on trust-building, clarity, and streamlined booking experience.

## Core Design Principles
1. **Mobile-First Trust**: Large, clear CTAs and immediate credibility through team photos
2. **Service Clarity**: Transparent pricing/service options with minimal friction
3. **Professional Warmth**: Balance technical expertise with approachable personality
4. **Speed to Action**: Minimize steps between landing and booking completion

## Typography System

**Primary Font**: Inter or Work Sans (Google Fonts)
- Headings: Bold (700), sizes 32px (mobile) to 56px (desktop)
- Subheadings: Semibold (600), 20px to 28px
- Body: Regular (400), 16px to 18px
- Form labels: Medium (500), 14px
- Buttons: Semibold (600), 16px uppercase

**Secondary Font**: System UI for form inputs and data display

## Layout & Spacing System

**Tailwind Spacing Units**: Consistently use 4, 6, 8, 12, 16, 20, and 24 units
- Section padding: py-16 (mobile), py-24 (desktop)
- Card padding: p-6 (mobile), p-8 (desktop)
- Component gaps: gap-6 to gap-8
- Form field spacing: space-y-6

**Container Widths**:
- max-w-7xl for full sections
- max-w-3xl for booking form
- max-w-4xl for service cards grid

## Component Library

### Hero Section (Full viewport on mobile)
- **Background**: Use provided mechanic workspace image (image_1763449354110.png) with dark overlay
- **Logo**: Jujars Mechanics logo prominently displayed, centered or top-left
- **Headline**: "Expert Auto Care You Can Trust" - bold, large typography
- **Subheadline**: Business hours, location, or key service promise
- **Primary CTA**: "Book Service Now" button with blurred background (backdrop-blur-md)
- **Trust Indicator**: "Family-owned since [year]" or customer rating

### Booking Form Section
**Multi-step Form Design** (Single page with visual progression):

Step Indicator: Progress dots or numbered steps at top

**Form Fields** (generous spacing, large touch targets):
1. Your Details: Name, Phone, Email (full-width inputs)
2. Vehicle Info: Make, Model, Year (grid layout on desktop: grid-cols-3)
3. Service Type: Radio buttons or large selection cards with icons
4. Preferred Date/Time: Date picker + time slot selection (visual calendar)
5. Additional Notes: Textarea for specific concerns

**Input Specifications**:
- Height: h-12 (48px) minimum for touch-friendly interaction
- Border radius: rounded-lg
- Focus states: Clear ring indication
- Error states: Red border with icon and message below field
- Success validation: Green checkmark on valid fields

**Form CTA**: Large "Confirm Booking" button, full-width on mobile, centered on desktop

### Services Showcase Section
**Grid Layout**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Service cards with icons (use Font Awesome automotive icons via CDN)
- Service title, brief description (2-3 lines)
- "From $XX" pricing indicator
- "Learn More" link

**Common Services**: Oil Change, Brake Service, Tire Rotation, Engine Diagnostics, AC Repair, Battery Replacement

### Team/About Section
**Layout**: Two-column on desktop (lg:grid-cols-2)
- Left: Team photo (use image_1763449348739.png - mechanics in uniform)
- Right: About text, credentials, years of experience
- Include second mechanic image (image_1763449343576.png) in staggered layout or as background element

### Contact/Location Section
**Grid Layout**: grid-cols-1 lg:grid-cols-2
- Left: Contact form (simplified - Name, Email, Message)
- Right: Business info (Address, Phone, Hours), map placeholder

### Navigation
**Mobile**: Hamburger menu with slide-out drawer
- Logo left, menu icon right
- Menu items: Services, Book Now, About, Contact

**Desktop**: Horizontal navigation bar
- Logo left, nav links center, "Book Now" CTA button right (highlighted)

## Images Implementation

**Primary Images**:
1. **Hero Background**: Mechanic workspace (image_1763449354110.png) - full-width, 70vh height with overlay
2. **Team Section**: Mechanics in uniform (image_1763449348739.png) - container-width, aspect-video
3. **About/Secondary**: Close-up mechanic photo (image_1763449343576.png) - smaller accent image
4. **Logo**: (image_1763449537390.png) - navbar and footer, height: h-12 to h-16

**Image Treatment**: All images use object-cover with subtle rounded corners (rounded-lg to rounded-xl) except hero (no rounding for full-bleed impact)

## Interactions & Animations

**Minimal Animation Budget**:
- Form field focus: Smooth border transition
- Button hover: Subtle scale (scale-105) - NO custom hover states for blur-backed buttons
- Success confirmation: Checkmark animation on form submission
- Scroll reveal: Subtle fade-in for service cards (optional library: AOS)

**NO**: Parallax scrolling, complex hero animations, carousel auto-play

## Mobile Optimization

**Critical Mobile Features**:
- Click-to-call phone number in header (tel: link)
- Sticky "Book Now" button at bottom of screen on scroll
- Form auto-fills where possible (autocomplete attributes)
- Large input fields (minimum 44x44px touch targets)
- Single column layout throughout
- Collapsible service details (accordions)

## Accessibility Standards

- ARIA labels on all form inputs
- Keyboard navigation throughout booking flow
- Error messages announced to screen readers
- Sufficient contrast ratios (WCAG AA minimum)
- Focus indicators on all interactive elements
- Alt text on all mechanic/service images

## Form Validation & Feedback

**Real-time Validation**:
- Phone number formatting as user types
- Email validation on blur
- Required field indicators (asterisks)
- Character count for textarea

**Success State**:
- Full-page confirmation with booking details summary
- "What's Next" section explaining follow-up process
- Option to add to calendar
- Print/email confirmation button

This design creates a trustworthy, conversion-optimized booking experience that showcases Jujars Mechanics' professionalism while maintaining approachable, user-friendly interactions across all devices.