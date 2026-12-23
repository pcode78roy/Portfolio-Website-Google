import type { PortfolioData } from '../types/portfolio';

export const STORAGE_KEY = 'piyush_paikroy_portfolio_v1';

export const HERO_IMAGE =
  '/src/assets/images/hero_editorial_workspace_1798003305126.jpg';
export const ABOUT_IMAGE =
  '/src/assets/images/about_studio_detail_1798003309539.jpg';
export const DESIGN_SYSTEM_IMAGE =
  '/src/assets/images/project_design_system_1798003307034.jpg';
export const ANALYTICS_IMAGE =
  '/src/assets/images/project_analytics_workspace_1798003306392.jpg';
export const SHADER_IMAGE =
  '/src/assets/images/project_creative_shader_1798003307506.jpg';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  name: 'Piyush Paikroy',
  kicker: 'Personal Site · Software & Interface Craft',
  heroHeadline: 'Building calm, reliable software for the web.',
  heroLead:
    'I am Piyush Paikroy—a software engineer and product builder focused on clean architecture, thoughtful interfaces, and tools that feel effortless to use.',
  heroImageUrl: HERO_IMAGE,
  heroImageAlt:
    'Minimalist sunlit workspace with an open aluminum laptop, grid notebook, pen, and ceramic mug on a pale stone desk.',
  aboutImageUrl: ABOUT_IMAGE,
  aboutImageAlt:
    'Quiet corner of a designer-engineer desk with a compact mechanical keyboard, open sketchbook, and glass vase in morning light.',
  aboutQuote:
    'Good software stays quiet until you need it—then answers immediately and cleanly.',
  aboutParagraphs: [
    'My work sits at the intersection of frontend engineering, interaction design, and dependable backend systems. I enjoy turning complex workflows into legible, fast interfaces without unnecessary ornament.',
    'Before writing code, I sketch the structure, question every step in the user journey, and aim for designs that age well. You can click "Customize site" in the footer anytime to tailor this page with your own projects, roles, and links.',
  ],
  email: 'piyushpaikroy2002@gmail.com',
  location: 'India · Working remotely',
  availabilityNote:
    'Open to thoughtful product collaborations, engineering roles, and freelance commissions.',
  metrics: [
    { value: '4+', label: 'Years building on the web' },
    { value: '18', label: 'Shipped interfaces & prototypes' },
    { value: '99%', label: 'Accessibility & contrast focus' },
    { value: '2026', label: 'Available for select projects' },
  ],
  capabilities: [
    {
      index: '01.',
      title: 'Interface Engineering',
      description:
        'Fast, accessible web applications built with React, TypeScript, and modern CSS with strict attention to motion and responsiveness.',
    },
    {
      index: '02.',
      title: 'Design Systems',
      description:
        'Reusable component libraries, spacing and type scales, and documentation that help teams ship consistent products faster.',
    },
    {
      index: '03.',
      title: 'Full-Stack Web Apps',
      description:
        'Clean APIs, reliable data modeling, and pragmatic server architecture designed to stay simple as products grow.',
    },
    {
      index: '04.',
      title: 'Interactive Prototyping',
      description:
        'Quick browser-native experiments to test navigation flows, visual direction, and interaction mechanics before full production.',
    },
  ],
  projects: [
    {
      id: 'gridmark-system',
      title: 'Gridmark Design System',
      subtitle: 'Modular typography, tokens, and accessible React primitives',
      category: 'Product',
      year: '2026',
      role: 'Design & Engineering',
      stack: 'React · TypeScript · Tailwind CSS',
      imageUrl: DESIGN_SYSTEM_IMAGE,
      imageAlt:
        'Printed Swiss typographic grid sheets and modular UI component cards arranged beside a matte monitor.',
      featured: true,
      summary:
        'A cohesive visual language and component library built to unify documentation, dashboards, and marketing pages under one calm grid system.',
      challenge:
        'Separate web surfaces had drifted into inconsistent spacing, mixed typography scales, and uneven keyboard accessibility.',
      approach:
        'Established a single token sheet covering color contrast, type hierarchy, and 8px spatial rhythm, then wrapped headless primitives with zero-runtime utility styling.',
      outcomes: [
        { label: 'Core components', value: '36' },
        { label: 'Bundle size (gzip)', value: '18 kB' },
        { label: 'Contrast coverage', value: 'WCAG AA' },
      ],
      liveUrl: '',
      repoUrl: '',
    },
    {
      id: 'ledgerview-workspace',
      title: 'Ledgerview Workspace',
      subtitle: 'Focused reading and metric review environment for small teams',
      category: 'Engineering',
      year: '2026',
      role: 'Full-Stack Developer',
      stack: 'TypeScript · Vite · Node.js',
      imageUrl: ANALYTICS_IMAGE,
      imageAlt:
        'Dark aluminum laptop on cool gray travertine displaying a minimal monochrome geometric layout with cobalt accents.',
      summary:
        'A distraction-free workspace for organizing quarterly notes, tabular financial summaries, and shared project checkpoints in one place.',
      challenge:
        'Existing team spreadsheets buried key narrative context beneath dense formulas and cluttered modal chains.',
      approach:
        'Paired tabular numeral tables directly beside concise markdown annotations, keeping load times instantaneous with optimistic local updates.',
      outcomes: [
        { label: 'First interaction', value: '< 120 ms' },
        { label: 'Weekly review time', value: '-40%' },
        { label: 'Keyboard shortcuts', value: '14' },
      ],
      liveUrl: '',
      repoUrl: '',
    },
    {
      id: 'prism-optics-lab',
      title: 'Prism Optics Study',
      subtitle: 'Real-time refraction and daylight caustic studies in the browser',
      category: 'Experiments',
      year: '2025',
      role: 'Creative Technologist',
      stack: 'Canvas API · TypeScript · Math',
      imageUrl: SHADER_IMAGE,
      imageAlt:
        'Cobalt blue and cool silver refracted daylight passing through fluted glass blocks onto a smooth white plaster wall.',
      summary:
        'A visual exploration translating architectural glass refraction into interactive light gradients tuned to natural time-of-day palettes.',
      challenge:
        'Most web shader demos feel overly neon and strain laptop batteries at 60fps.',
      approach:
        'Modeled restrained physical color palettes inspired by morning concrete and optical glass, throttling redraws automatically when out of view.',
      outcomes: [
        { label: 'Target frame rate', value: '60 fps' },
        { label: 'Light presets', value: '6' },
        { label: 'Zero dependencies', value: '100%' },
      ],
      liveUrl: '',
      repoUrl: '',
    },
    {
      id: 'fieldnotes-index',
      title: 'Fieldnotes Index',
      subtitle: 'Keyboard-first personal archive for essays, clippings, and links',
      category: 'Engineering',
      year: '2025',
      role: 'Creator',
      stack: 'React · Markdown · Local Storage',
      plateVariant: 'notes',
      summary:
        'An ultra-light personal reading index inspired by physical card catalogs, prioritizing instant search, clean margins, and offline durability.',
      challenge:
        'Bookmarking tools accumulated unread noise and slowed down after a few hundred saved notes.',
      approach:
        'Built an indexed flat-file store with full-text filtering, unboxed typographic metadata, and one-click JSON export for long-term ownership.',
      outcomes: [
        { label: 'Search latency', value: '4 ms' },
        { label: 'Format lock-in', value: 'None' },
        { label: 'Offline support', value: 'Full' },
      ],
      liveUrl: '',
      repoUrl: '',
    },
    {
      id: 'cadence-planner',
      title: 'Cadence Weekly Planner',
      subtitle: 'Calm time-blocking calendar designed around deep work windows',
      category: 'Product',
      year: '2025',
      role: 'Product & UI',
      stack: 'TypeScript · React · CSS Grid',
      plateVariant: 'schedule',
      summary:
        'A minimalist weekly scheduler that trades aggressive notification badges for gentle morning blocks and clear end-of-week reflection.',
      challenge:
        'Traditional calendars treat every 15-minute gap as available space, fragmenting engineering focus.',
      approach:
        'Designed a 2-tier morning/afternoon rhythm with keyboard drag adjustments and quiet tabular time summaries.',
      outcomes: [
        { label: 'Focus block view', value: '5 days' },
        { label: 'Setup time', value: '2 min' },
        { label: 'Contrast ratio', value: '9.4:1' },
      ],
      liveUrl: '',
      repoUrl: '',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      period: '2025 — Present',
      role: 'Independent Product Engineer',
      organization: 'Self-Employed',
      summary:
        'Designing and shipping custom web interfaces, design systems, and interactive prototypes end-to-end with founders and product teams.',
    },
    {
      id: 'exp-2',
      period: '2023 — 2025',
      role: 'Frontend Systems Engineer',
      organization: 'Web Applications & Tooling',
      summary:
        'Led component architecture, performance tuning, and accessibility audits across responsive React and TypeScript workspaces.',
    },
    {
      id: 'exp-3',
      period: '2022 — 2023',
      role: 'Software Developer',
      organization: 'Full-Stack Web Projects',
      summary:
        'Built reliable backend endpoints, structured content workflows, and clean responsive layouts for early-stage digital products.',
    },
  ],
  writing: [
    {
      id: 'calm-grids',
      title: 'Why Calm Grids Outlast Visual Trends',
      topic: 'Design',
      date: 'Oct 2026',
      readTime: '4 min read',
      excerpt:
        'Notes on proportion, generous whitespace, and letting typography do the heavy lifting instead of decorative chrome.',
      body: [
        'Every few months the web swings toward a new decorative layer: heavy drop shadows, neon glows, nested rounded boxes, and animated borders competing for attention on the same screen.',
        'When you strip those layers away, structure has to stand on its own. A disciplined baseline grid, clear typographic scale, and intentional contrast give the reader confidence before they read a single sentence.',
        'My practical rule is simple: add one line, one tint, or one shadow only when removing it would make the hierarchy unclear. Everything else is noise that quietly wears people down.',
      ],
    },
    {
      id: 'fast-interfaces',
      title: 'Perceived Speed Starts With Restraint',
      topic: 'Engineering',
      date: 'Aug 2026',
      readTime: '5 min read',
      excerpt:
        'Most sluggish web apps do not suffer from slow frameworks—they suffer from doing too much work before showing the first useful pixel.',
      body: [
        'Users rarely measure Lighthouse scores directly, but they immediately notice when a button hesitates, a modal jumps sideways, or a headline waits for an entrance animation to become readable.',
        'Keeping animations under 200ms, animating only transform and opacity, and rendering primary content directly in the initial DOM turn an average interface into something crisp and tactile.',
        'Performance is not just a technical metric at the end of a sprint. It is a core part of how trustworthy a piece of software feels.',
      ],
    },
    {
      id: 'durable-tools',
      title: 'Building Small Tools You Actually Keep',
      topic: 'Craft',
      date: 'May 2026',
      readTime: '3 min read',
      excerpt:
        'Lessons from writing simple personal software that stays useful years later without constant maintenance.',
      body: [
        'Side projects often stall because we architect them like global platforms before a single person uses them daily. Complexity grows faster than utility.',
        'The tools I still open every week share three qualities: plain data formats you can export anytime, zero account friction, and one narrow problem solved thoughtfully.',
        'Starting small does not mean thinking small—it means giving the core idea enough room to prove itself cleanly.',
      ],
    },
  ],
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { id: 'x', label: 'X / Twitter', url: 'https://x.com' },
  ],
};
