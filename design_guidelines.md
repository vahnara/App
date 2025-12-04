# Vahnara Landing Page Design Guidelines

## Design Approach
Modern, clean landing page design with focus on real-world social gaming and AR elements. Balance playfulness with professionalism to appeal to active lifestyle users and AR gaming enthusiasts.

## Layout System
**Spacing**: Use consistent vertical rhythm with generous section padding (py-16 to py-24 on desktop, py-12 on mobile)
**Container**: Max-width of 1200px for content sections, full-width for hero and accented sections
**Grid**: Use CSS Grid or Flexbox for responsive layouts

## Typography
**Font Stack**: Google Font (e.g., Inter, Poppins) or modern system font stack
**Hierarchy**:
- Hero headline: Large, bold (3xl to 5xl)
- Section headings: Medium-large, bold (2xl to 3xl)
- Subheadings: Medium weight (xl to 2xl)
- Body text: Regular weight, comfortable line-height (1.6-1.8)
- CTA buttons: Medium weight, uppercase or sentence case

## Component Library

### Hero Section
- Full viewport height or near-full (80-90vh)
- Centered content with title, subtitle, description paragraph
- Primary CTA button: "Email for Early Access" (mailto link)
- Optional phone mockup placeholder (styled box or simple illustration)

### Content Sections
**What is Vahnara**: Bullet-pointed list with icon accents, 2-column on desktop
**How It Works**: 3-card horizontal layout (stack on mobile), numbered steps with icons
**Key Features**: 4-card grid (2x2 on desktop, 1 column on mobile) with icons and descriptions
**VCI-Viki Device**: Dedicated highlight section with placeholder device illustration (circular/rounded gradient shape), bullet points, "Prototype in development" label
**Who Is Vahnara For**: Simple list layout with target audience bullets
**Early Access**: Prominent CTA section with distinct background treatment, email instructions, and mailto button
**Vision/About**: Single-column text layout, centered, max-width for readability

### Navigation
Smooth-scrolling anchor links to main sections (Hero, How It Works, Features, VCI-Viki, Early Access)

### Buttons
Rounded corners (border-radius: 0.5rem to 1rem), generous padding, clear hover states

## Visual Treatment
**Palette**: Choose either dark-on-light or light-on-dark as base, with one accent section using inverted treatment (e.g., Early Access section)
**Cards**: Rounded corners, subtle shadows or borders
**Illustrations**: Placeholder areas for device mockup (simple gradient circles/shapes)
**Icons**: Use icon library (Heroicons or Font Awesome) for features, steps, and bullets

## Images
**Hero Section**: Include mock phone screen or app interface placeholder (styled box with gradient or simple UI elements)
**VCI-Viki Device**: Circular or rounded placeholder with gradient representing the Pokéball-inspired device

## Responsiveness
**Mobile-first approach**: Stack all multi-column layouts to single column
**Breakpoints**: Mobile (<768px), Tablet (768px-1024px), Desktop (>1024px)
**Navigation**: Consider hamburger menu for mobile if nav links are numerous

## Footer
Simple, centered layout with copyright text and mailto contact link