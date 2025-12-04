# NeuroGuard Medical AI Dashboard - Design Guidelines

## Design Approach
**System-Based Approach**: Fluent Design System (Microsoft) - optimized for data-heavy, professional medical applications with clean information architecture.

## Core Design Principles
- **Medical-Tech Aesthetic**: Professional, trustworthy, clinical precision
- **Data Clarity**: Information hierarchy prioritizes critical patient data and metrics
- **Desktop-First**: Optimized for clinical workstation environments with responsive mobile fallback

## Color Strategy
**As specified by user requirements - DO NOT DEVIATE**:
- Base: White backgrounds with grey (#F5F5F5) sections
- Accents: Blue (#2563EB) for primary actions and highlights
- Severity Indicators: Red (critical), Orange (warning), Yellow (caution), Green (normal)
- Neutrals: #E5E7EB (borders), #6B7280 (secondary text), #111827 (primary text)

## Typography System
**Font**: Inter or similar professional sans-serif via Google Fonts
- **Headers**: 24px/32px (Page titles), 18px/28px (Section headers)
- **Body**: 14px/20px (Primary), 12px/16px (Labels/Meta)
- **Data Display**: 16px/24px medium weight for KPIs, metrics
- **Monospace**: For numerical data, timestamps, model parameters

## Layout Architecture

### Sidebar Navigation (Fixed Left)
- Width: 240px desktop, collapsible to 64px (icon-only)
- Sections: Logo, 9 main nav items, user profile at bottom
- Active state: Blue accent border-left + background tint

### Main Content Area
- Max-width: Full viewport minus sidebar
- Padding: 32px (desktop), 16px (mobile)
- Grid: 12-column system for dashboard cards

## Component Library

### KPI Cards (Overview Dashboard)
- 4-column grid (grid-cols-4)
- White background, subtle border, 16px padding
- Large metric number (32px), small label (12px)
- Optional trend indicator (↑/↓ with percentage)

### Charts & Visualizations
**Seizure Prediction Timeline**: Line chart, full-width, height 300px
**Confusion Matrix**: 2x2 grid, color-coded cells
**EEG Waveforms**: Stacked multi-channel display, black traces on white
**Heatmap**: Patient rows × time columns, color gradient intensity
**ROC/PR Curves**: Standard scientific plot styling

### Data Tables
- Striped rows (odd: white, even: #F9FAFB)
- Header: #F3F4F6 background, 12px bold uppercase labels
- Row height: 48px, 16px cell padding
- Sortable columns with caret indicators
- Action buttons: Icon-only or text links in blue

### Forms & Inputs
- Label: 14px medium, 8px margin-bottom
- Input fields: 40px height, 12px padding, #E5E7EB border
- Dropdowns: Native select styling with custom arrow
- Upload zones: Dashed border, centered icon + text

### Modals & Panels
- Overlay: rgba(0,0,0,0.5)
- Modal: White, rounded-lg (8px), max-width 600px, 24px padding
- Right-side panels: 400px width for drill-down details

### Alerts & Notifications
- List items with left-border severity color (4px width)
- Timestamp in grey, alert text in black
- Badge indicators: Pill shape, 20px height

## Page-Specific Layouts

### Overview Dashboard
Top row: 4 KPI cards
Mid row: 2-column grid (Prediction Timeline left, Confusion Matrix right)
Bottom: Full-width heatmap above alerts list

### Live Monitoring
Filter bar: Horizontal row of dropdowns
Main: EEG waveform canvas (full-width, 60% height)
Right panel: Risk gauge (200px circular), prediction window, controls

### Model Lab
Tab navigation: 3 tabs (Train, Evaluate, Compare)
Form fields: 2-column layout for parameters
Results area: Charts grid below form
Comparison: Side-by-side table with radar chart

### Data Manager
Top: Upload button (blue, prominent)
Table: Full-width with search/filter bar
Actions: Icon buttons per row

## Spacing System
**Tailwind units**: 2, 4, 8, 12, 16, 24, 32
- Component internal: p-4
- Section spacing: py-8 or py-12
- Page margins: p-8 desktop, p-4 mobile
- Card gaps: gap-6 for grids

## Mobile Responsive
- Sidebar → Hamburger menu (top-left)
- KPI cards → Stack vertically (grid-cols-1)
- Charts → Full-width, horizontally scrollable if needed
- Tables → Card view with stacked fields
- 2-column layouts → Single column stack

## Icons
**Library**: Heroicons (via CDN)
- Navigation: 20px outline style
- Actions: 16px solid style
- Status indicators: 12px filled circles

## Images
**No hero images** - This is a data-focused medical dashboard.
**Avatars**: User profile thumbnails (32px circular) in collaboration threads
**Logo**: NeuroGuard branding (top-left sidebar, 180x40px area)
**Empty States**: Simple icon + text, no illustrations

## Interactive States
- Buttons: Blue background, white text, rounded-md (6px), 10px/16px padding
- Hover: Darken 10%, no blur effects on regular buttons
- Active/Selected: Solid blue background for tabs/nav items
- Disabled: 50% opacity, no pointer events

## Accessibility
- WCAG AA contrast ratios maintained
- Focus states: 2px blue outline
- Semantic HTML for screen readers
- Keyboard navigation for all interactive elements