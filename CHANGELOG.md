# Changelog

## v0.5

- Removed unused default Next.js Geist fonts (Geist, Geist_Mono) from layout.tsx.
- Cleaned up root HTML class variables for custom font loading compatibility.

## v0.4

- Created custom vector brand favicon.svg using E&E gold serif lettering in public directory.
- Removed default Next.js favicon.ico from the src/app directory.
- Configured layout.tsx metadata to reference the new favicon path.

## v0.3

- Updated page metadata in layout.tsx with Estate & Ember branding, SEO keywords, and OpenGraph tags.
- Removed unused Next.js starter SVG assets (file.svg, globe.svg, next.svg, vercel.svg, window.svg) from the public directory.

## v0.2

- Refined color palette globally using Tailwind CSS v4 variables in globals.css (Background #181311, clay/terracotta accent lines, cream text).
- Imported Google Fonts Playfair Display (headings) and Inter (body) inside globals.css.
- Redesigned Hero.tsx with left-aligned editorial layout, ken-burns image slow transition, and radial contrast vignetting.
- Restyled StorySection.tsx to overlap the text copy block slightly over the heritage image on desktop.
- Polished SignatureDrinks.tsx to introduce asymmetrical card offsets (shifting the middle drink downwards) and custom terracotta accent borders.
- Re-architected Gallery.tsx to use an asymmetrical masonry-like collage instead of a perfect grid.
- Redesigned Testimonials.tsx to use a dual-panel magazine review spread.
- Polished Contact.tsx to implement borderless bottom-line inputs simulating a boutique concierge booking experience.
- Simplified Footer.tsx with a minimal, low-contrast typography layout.

## v0.1

- Created Next.js project.
- Created documentation system.
- Created folder structure.
- Implemented responsive Navbar.tsx component with custom theme styling and transitions.
- Created remaining landing page sections (Hero, StorySection, SignatureDrinks, Gallery, Testimonials, Contact, Footer).
- Integrated all components in page.tsx and verified build output.