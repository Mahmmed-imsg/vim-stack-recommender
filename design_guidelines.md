# IMSG VIM Stack Recommender - Design Guidelines

## Design Approach

**Selected Approach**: Design System with Custom Branding
This is a B2B enterprise intelligence tool requiring professional credibility while showcasing IMSG's innovative brand identity. We'll use a modern design system foundation enhanced with bold brand elements to balance trustworthiness with forward-thinking innovation.

**Key Design Principles**:
1. **Confident Intelligence**: Professional UI that communicates expertise and data-driven insights
2. **Brand Boldness**: Strategic use of teal/magenta gradient moments that don't overwhelm utility
3. **Information Hierarchy**: Clear visual separation between input controls, AI-generated insights, and supporting data
4. **Progressive Disclosure**: Journey from simple selection to comprehensive multi-layered recommendations

---

## Typography

**Font Stack**:
- **Headlines/Display**: Poppins (700 weight) - for hero, section titles, card headers
- **Body/UI**: Inter (400, 600, 700 weights) - for all interface text, descriptions, data

**Type Scale**:
- Hero headline: text-4xl md:text-5xl (36-48px)
- Section headers: text-2xl md:text-3xl (24-30px)
- Card titles: text-xl font-semibold (20px)
- Subsection headers: text-lg font-semibold (18px)
- Body text: text-base (16px)
- Supporting/meta text: text-sm (14px)
- Badges/tags: text-xs font-semibold (12px)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Component internal padding: p-4 to p-8
- Section spacing: space-y-12 to space-y-20
- Card grids: gap-6 to gap-8
- Micro-spacing (tags, pills): gap-2 to gap-3

**Container Strategy**:
- Max-width: max-w-7xl (1280px) for main content
- Page padding: px-4 md:px-6 lg:px-8
- Viewport sections: py-12 md:py-20 for major sections

**Grid Layouts**:
- Three-pillar VIM cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Tool grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Stakeholder grid: grid-cols-1 md:grid-cols-2

---

## Core Components

### Header Section
- Compact top navigation with IMSG logo (left), "Powered by AI" badge (right)
- Hero area with gradient text treatment for "Venture Intelligence Model"
- Tagline emphasizing AI-powered industry-specific recommendations
- Four brand badges in pill format: IMSG, IMSG VIM, TBPIEB, WBT with T&T

### Industry Selection Panel
- Elevated card with subtle shadow and border
- Three-column dropdown layout (Industry, Division, Subgroup) with responsive stacking
- Clear labels above each dropdown
- Prominent "Generate AI Recommendation" button with gradient background (teal to purple)
- Loading state with animated gradient shimmer during AI processing

### Results Visualization

**VIM Classification Header**:
- Visual "intelligence bar" showing AI processing - horizontal gradient bar with subtle animation
- Classification path display (ANZSIC/NAICS/ISIC hierarchy) in muted text below

**Three-Pillar Cards** (Venture Build, Venture Launch, Cross-Cutting):
- Large cards with generous padding (p-6 to p-8)
- Gradient accent bar at top of each card (different gradient per pillar)
- Pillar label as small gradient text badge
- Section title in bold
- Items displayed as stacked blocks with bullet points
- Each item includes: name (bold), rationale (regular text), tool pills

**Tool Pills**:
- Small rounded pills (rounded-full) with border
- Tool name + category in compact text
- Optional logo icon (16px) if available
- Flex-wrap layout allowing natural flow
- Subtle hover state (slight scale and shadow)

**Stakeholder Section**:
- Four-quadrant grid (2x2 on desktop, stacked on mobile)
- Each quadrant: role title (semibold) + needs description (regular)
- Subtle background differentiation per stakeholder type

**Quick Start Checklist**:
- Numbered list with large, prominent numbers
- Each step in its own card or with generous spacing
- Action-oriented language

### Visual Elements

**Gradient Moments** (use sparingly for impact):
- Hero headline gradient: linear-gradient(90deg, teal → magenta)
- Primary CTA button: linear-gradient(135deg, teal → purple)
- Pillar accent bars: different gradient combinations
- Intelligence bar visualization

**Badges/Pills**:
- Brand badges: border + subtle background, teal or magenta accent
- Tool pills: neutral with border, clean and readable
- Status indicators: gradient backgrounds where appropriate

**Cards & Containers**:
- White backgrounds with subtle border (border-gray-200)
- Rounded corners: rounded-xl to rounded-2xl
- Subtle shadows: shadow-sm for elevation, shadow-md for interactive cards
- Hover states on interactive cards: translate-y-1, enhanced shadow

---

## Component Details

### Navigation Bar
- Fixed or sticky header with backdrop blur effect
- IMSG logo (left), navigation links (center if needed), AI badge (right)
- Minimal height, clean separation from content

### CTA Button (Generate Recommendation)
- Large touch target (px-8 py-4)
- Gradient background with white text
- Rounded corners (rounded-lg)
- Disabled state: reduced opacity, no gradient
- Loading state: pulsing animation or spinner

### Empty State (Before Generation)
- Centered prompt encouraging user to select industry
- Placeholder illustration or icon
- Light background to differentiate from results area

### Results Cards
- Consistent card structure across all three VIM pillars
- Clear visual hierarchy: tag → title → items → tools
- Adequate whitespace between items (space-y-4)

### Tool Display
- Compact but readable pill format
- Consistent sizing and spacing
- Logo integration when available (inline, small)
- Category label for context

---

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layout for all grids
- Stacked dropdowns in selection panel
- Full-width CTA button
- Reduced padding and font sizes (scale down by ~15%)
- Maintain readability, avoid cramped spacing

**Tablet (768px - 1024px)**:
- Two-column grids where appropriate
- Balanced spacing
- Optimal for side-by-side VIM pillar comparison

**Desktop (> 1024px)**:
- Three-column VIM pillar layout
- Full grid displays for tools and stakeholders
- Maximum content width enforced (max-w-7xl)

---

## Animation & Interaction

**Minimal Animation Philosophy**: Use sparingly for feedback, not decoration

**Permitted Animations**:
- Loading state: Subtle gradient shimmer on intelligence bar during AI generation
- Button states: Gentle hover lift (translate-y-1) and shadow enhancement
- Card hovers: Subtle elevation change
- Results reveal: Simple fade-in when AI results populate (duration-300)

**Prohibited**:
- Complex scroll animations
- Distracting background effects
- Unnecessary micro-interactions on static content

---

## Accessibility

- Maintain WCAG AA contrast ratios throughout (especially gradient text)
- Ensure dropdowns and buttons have proper focus states (ring-2 ring-teal-500)
- Use semantic HTML structure (proper headings, lists, buttons)
- Include aria-labels for icon-only elements
- Ensure tool pills are keyboard navigable if interactive

---

## Images

**Hero Section**: No large hero image required - this is a utility-focused tool. Use gradient text treatment and badges for visual impact instead.

**Tool Logos**: Small inline icons (16px) within tool pills sourced from public logo URLs where available. If logo unavailable, use text-only format.

**Placeholder/Empty State**: Optional simple illustration or icon suggesting AI processing or industry analysis - keep minimal and professional.

---

## Brand Expression

Balance professional credibility with IMSG's innovative brand:
- Use teal/magenta gradients strategically (hero, CTA, accents) - not everywhere
- Maintain clean, data-forward layouts that prioritize information
- Let the comprehensive AI recommendations be the star - UI supports, doesn't compete
- Brand badges visible but not overwhelming
- Gradient effects used to highlight key moments in user journey (selection → generation → results)