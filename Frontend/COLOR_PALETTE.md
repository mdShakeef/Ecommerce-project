# CEYLOSOFT Modern Color Palette

## Base Colors

### Primary Blue (#007BFF)
- **Usage**: Main brand color, primary buttons, links, important UI elements
- **CSS Variable**: `var(--primary-color)`
- **Tailwind**: `bg-primary`, `text-primary`, `border-primary`

### Secondary Cyan (#00C6FF)
- **Usage**: Secondary actions, highlights, accents
- **CSS Variable**: `var(--secondary-color)`
- **Tailwind**: `bg-secondary`, `text-secondary`, `border-secondary`

### Accent Gold (#FFB400)
- **Usage**: Call-to-action elements, special offers, badges
- **CSS Variable**: `var(--accent-color)`
- **Tailwind**: `bg-accent`, `text-accent`, `border-accent`

### Background (#F8FAFC)
- **Usage**: Page background, light surfaces
- **CSS Variable**: `var(--bg-color)`
- **Tailwind**: `bg-background`

### Text (#1E293B)
- **Usage**: Primary text content
- **CSS Variable**: `var(--text-color)`
- **Tailwind**: `text-text`

## Gradients

### Primary Gradient
```css
background: var(--gradient-primary);
/* or Tailwind */
bg-gradient-primary
```
**Effect**: Blue to Cyan gradient (135deg)

### Accent Gradient
```css
background: var(--gradient-accent);
/* or Tailwind */
bg-gradient-accent
```
**Effect**: Gold gradient with warmth

### Hero Gradient
```css
background: var(--gradient-hero);
/* or Tailwind */
bg-gradient-hero
```
**Effect**: Full spectrum from Blue → Cyan → Gold

### Subtle Gradient
```css
background: var(--gradient-subtle);
/* or Tailwind */
bg-gradient-subtle
```
**Effect**: Soft overlay gradient

## Shadows

### Small Shadow
```css
box-shadow: var(--shadow-sm);
/* or Tailwind */
shadow-sm
```

### Medium Shadow
```css
box-shadow: var(--shadow-md);
/* or Tailwind */
shadow-md
```

### Large Shadow
```css
box-shadow: var(--shadow-lg);
/* or Tailwind */
shadow-lg
```

### Extra Large Shadow
```css
box-shadow: var(--shadow-xl);
/* or Tailwind */
shadow-xl
```

### Glow Effect
```css
box-shadow: var(--shadow-glow);
/* or Tailwind */
shadow-glow
```

## Border Radius

- **Small**: `8px` - `rounded-sm`
- **Default**: `12px` - `rounded`
- **Large**: `16px` - `rounded-lg`
- **Extra Large**: `24px` - `rounded-xl`
- **Full**: `9999px` - `rounded-full`

## Usage Examples

### Primary Button
```jsx
<button className="bg-gradient-primary text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-smooth">
  Click Me
</button>
```

### Card with Hover Effect
```jsx
<div className="bg-surface rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-smooth border border-border">
  <div className="p-6">
    <h3 className="text-text font-semibold">Card Title</h3>
    <p className="text-text-muted">Card description</p>
  </div>
</div>
```

### Accent Badge
```jsx
<span className="bg-gradient-accent text-text px-4 py-1 rounded-full text-sm font-semibold shadow-sm">
  New
</span>
```

### Secondary Button
```jsx
<button className="border-2 border-primary text-primary px-6 py-3 rounded-lg hover:bg-gradient-primary hover:text-white hover:border-transparent transition-smooth">
  Learn More
</button>
```

## CSS Classes Available

### Button Styles
- `.btn` - Base button
- `.btn-primary` - Primary gradient button
- `.btn-secondary` - Outlined button with hover fill
- `.btn-accent` - Accent gradient button

### Product Card
- `.product-card` - Modern card with hover effects
- Includes gradient overlay on hover
- Enhanced shadows and border color change

## Transition Effects

All interactive elements use smooth cubic-bezier transitions:
```css
transition: var(--transition-smooth);
/* or Tailwind */
transition-smooth
```

## Dark Mode Support

The color palette includes dark mode variants. Toggle with:
```html
<html data-theme="dark">
```

Dark mode colors automatically adjust for:
- Background
- Surface
- Text
- Borders
