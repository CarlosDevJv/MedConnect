Refine the MediConnect system to be fully responsive across desktop, tablet and mobile devices.

IMPORTANT:

Do not remove or replace existing features or screens.
Only adapt the layout and user experience for different screen sizes.

The interface must remain in Brazilian Portuguese (PT-BR).

Maintain the existing design system:

Font: Poppins
Primary CTA: #E79824
Text color: #4E4D4D
Background: #FCFCFC

Use reusable React-style components and responsive layout principles.

📐 BREAKPOINTS

Create layouts for three screen sizes:

Desktop: 1440px
Tablet: 768px
Mobile: 375px

🖥️ DESKTOP (FULL EXPERIENCE)

Sidebar:
Always visible (expanded or collapsible)

Layout:
Multi-column grid

Show all features:
Dashboard, Pacientes, Agenda, Prontuário, Financeiro, etc.

📱 MOBILE (SIMPLIFIED EXPERIENCE)

Transform the layout to mobile-first usability.

Navigation:

Replace sidebar with:

Hamburger menu (top left)

Sidebar becomes:

Full-screen overlay menu

Dashboard:

Stack all cards vertically
Reduce spacing
Highlight only key metrics

Agenda:

Switch from full calendar to:

List view of appointments

Each item:

Horário
Paciente
Status
Médico

Prontuário:

Tabs become:

Scrollable horizontal tabs

Content becomes:

Single column layout

Chat (Interno e Suporte):

Transform floating chat into:

Full-screen modal on mobile

Buttons:

Increase size (touch-friendly)

Minimum height:

44px

📲 TABLET (INTERMEDIATE)

Sidebar:

Collapsible

Layout:

2 columns

Balance between desktop and mobile

🔄 COMPONENT BEHAVIOR

All components must be responsive:

Cards → stack on mobile
Tables → turn into list view
Forms → full width inputs
Modals → full screen on mobile

🧠 UX RULES

Prioritize usability on mobile:

Less information per screen
Clear hierarchy
Large touch areas
Simple navigation

🎯 DESIGN GOAL

The system should feel like a real SaaS product used in:

Desktop (administração)
Tablet (uso médico)
Mobile (uso rápido e consultas)