# Interactive World Map Game for Kids - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from educational gaming platforms like Khan Academy Kids and PBS Kids Games, focusing on bright, engaging visuals that maintain educational clarity.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Main Blue: 210 85% 60% (ocean/water areas)
- Forest Green: 120 70% 45% (land masses)
- Sunny Yellow: 45 90% 65% (highlights and success states)

**Supporting Colors:**
- Soft Purple: 280 60% 70% (UI elements)
- Coral Pink: 15 80% 70% (incorrect feedback)
- Pure White: 0 0% 100% (text and backgrounds)

### B. Typography
**Primary Font**: Nunito (Google Fonts) - rounded, kid-friendly
- Headers: 700 weight, 2xl-4xl sizes
- Body text: 600 weight, lg-xl sizes
- Game instructions: 500 weight, base-lg sizes

### C. Layout System
**Spacing**: Tailwind units of 4, 6, 8, and 12
- Consistent padding: p-6, p-8
- Generous margins: m-4, m-8
- Component spacing: space-y-6, gap-8

### D. Component Library

**Game Board:**
- Full-screen SVG map container with rounded corners (rounded-2xl)
- Continent regions with hover states and click feedback
- Large touch targets (minimum 60px) for mobile optimization

**UI Controls:**
- Rounded buttons (rounded-full) with soft shadows
- Progress indicators with colorful fill animations
- Audio toggle button in top corner

**Feedback System:**
- Success animations with bouncing effects
- Color-coded visual feedback (green success, red incorrect)
- Score display with large, friendly numbers

**Mobile Optimization:**
- Bottom navigation bar for easy thumb access
- Large continent labels with clear typography
- Simplified UI with essential controls only

### E. Game Mechanics Design
- Drag-and-drop targets with generous drop zones
- Click-to-select alternative for accessibility
- Visual continent highlighting on interaction
- Immediate audio and visual feedback

## Key Design Principles
1. **Clarity First**: Simple, uncluttered interface prioritizing game elements
2. **Kid-Friendly**: Rounded corners, soft shadows, playful colors
3. **Mobile-Optimized**: Large touch targets and simplified interactions
4. **Cultural Sensitivity**: Appropriate color choices and clear Tajik text display
5. **Educational Focus**: Clear visual hierarchy emphasizing learning objectives

## Images
**Hero Elements**: No large hero image needed - the interactive SVG world map serves as the primary visual element, taking up the main game area with colorful, simplified continent shapes that are clearly distinguishable and labeled in Tajik.