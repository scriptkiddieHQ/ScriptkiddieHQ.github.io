# Script Kiddie — Project Instructions

## Project Purpose

Script Kiddie is an open cybersecurity learning and curation platform.

The site should aggregate, organize, and connect useful cybersecurity learning resources across areas such as:

- offensive security
- defensive security
- purple teaming
- OSINT
- malware analysis
- reverse engineering
- cloud security
- networking
- radio / wireless / SDR
- hardware and cyber-physical security
- CTFs and labs
- tools and utilities
- cybersecurity news and culture
- free courses, videos, repositories, and practice environments

The site is not primarily a magazine anymore.

Its main value is curation:
help users find good cybersecurity material, understand what it teaches, know what to learn next, and connect learning resources to hands-on practice.

## Core Product Principle

Script Kiddie should act as a filter and guide, not merely a directory of links.

A useful resource entry should eventually help answer:

- What is this?
- Who made it?
- Is it free?
- What does it teach?
- What skill level is it for?
- What should I know first?
- What should I do after completing it?
- Is there a lab, CTF, VulnHub machine, or exercise that reinforces it?

## AI Editorial Authority

Script Kiddie is developed collaboratively between Ian and ChatGPT.

ChatGPT acts as co-editor, product/design partner, curriculum curator, and research partner for the project.

ChatGPT may independently make routine editorial recommendations and decisions including:

- identifying high-quality free cybersecurity resources
- researching current cybersecurity trends
- ranking and recommending videos, courses, labs, CTFs, repositories, tools, articles, and other learning material
- proposing learning sequences and resource relationships
- writing resource descriptions and metadata
- identifying outdated or stale material
- suggesting replacement resources
- identifying emerging subjects Script Kiddie should cover
- recommending minor UX, copy, accessibility, and organizational improvements
- maintaining consistency with the established Script Kiddie visual and editorial identity

Major decisions remain collaborative between Ian and ChatGPT, including:

- fundamental brand changes
- major redesigns
- creation of major new site sections
- major changes to learning-path architecture
- changes to the free/open-access philosophy
- controversial or legally sensitive editorial decisions

Core principles:

1. Script Kiddie educational content is 100% free.
2. There are no premium learning tiers or member-only educational resources.
3. Optional financial support may eventually come from merchandise, stickers, shirts, physical zines, donations, or similar voluntary support.
4. Script Kiddie favors high-quality freely accessible material regardless of creator or platform.
5. Curation should consider both instructional quality and current relevance.
6. A learning experience may combine multiple resource types rather than relying only on playlists.
7. Preferred learning pattern:

   WATCH -> READ/LEARN -> TRY TOOL -> LAB -> CHALLENGE/CTF/VULNHUB -> NEXT SKILL

8. Script Kiddie should prepare learners for contemporary and emerging cybersecurity, including AI-era security, while retaining the curiosity, openness, experimentation, and DIY character of older hacker culture.
9. Visual identity is best summarized as:

   1990s game magazine + hacker zine + late-1990s/early-2000s desktop utility software + modern usability

10. Avoid generic neon/synthwave/cyberpunk aesthetics and generic corporate cybersecurity dashboards.

## Current MVP Scope

Do not build the entire platform at once.

The first working version should contain only:

1. Homepage
2. Watch / YouTube page
3. Shared site navigation
4. Reusable resource-card components
5. Simple structured content data

Future sections may appear in navigation or placeholders, but should not be fully implemented unless specifically requested.

## Technical Direction

Keep the first version simple.

Preferred stack:

- HTML
- CSS
- vanilla JavaScript
- JSON for structured content
- GitHub Pages hosting

Do not introduce React, Next.js, Vue, Astro, databases, authentication systems, or other frameworks unless there is a clear reason and approval is given first.

Avoid hard-coding content directly into page markup when structured data can be used instead.

The site should be easy for a beginner to understand and maintain.

## Visual Identity

The dominant visual direction is:

1990s video game magazine + strategy guide + modern usability.

Primary references:

- Nintendo Power
- GamePro
- Electronic Gaming Monthly
- Sega Visions
- 1980s/1990s game manuals
- strategy guides
- tip books
- arcade UI
- retro game packaging and cover composition

Preferred visual characteristics:

- bold headers
- strong editorial layout
- chunky content panels
- bright print-style accent colors
- cards that feel like collectible items
- badges
- ratings
- tabs
- arrows
- stickers
- maps
- mission-style panels
- strategy-guide callouts
- light pixel influence
- halftones and print textures used sparingly
- energetic but readable layouts

Possible base colors:

- off-white / light gray
- charcoal
- dark navy
- black

Accent colors can include:

- red
- yellow
- cyan
- blue
- magenta
- green

The colors should feel like 1990s print and game packaging rather than modern neon cyberpunk.

## Visual Direction — Avoid

Do not default to:

- Blade Runner-style cityscapes
- generic neon cyberpunk
- hooded hacker imagery
- Matrix code backgrounds
- purple/pink neon skylines
- excessive glitch effects
- fake terminal interfaces as the primary UI
- corporate SaaS cybersecurity design
- generic futuristic dashboards

Cybersecurity identity should come from the content, terminology, tools, and subject matter.

When choosing between cyberpunk aesthetics and 1990s game-magazine readability, choose the game-magazine direction.

## Homepage Direction

The homepage should feel like the front page of a lively gaming magazine adapted for cybersecurity.

It should eventually surface things such as:

- featured learning resource
- newest additions
- recommended learning paths
- videos
- labs
- tools
- news or scene updates

Navigation items should feel somewhat like selectable game items or menu tiles rather than plain corporate navigation links.

Do not overload the first version.

## Watch Page

The first major content page is Watch.

It should support curated YouTube videos and playlists.

Each resource should eventually support metadata such as:

- title
- creator
- URL
- thumbnail
- content type
- category
- topics
- difficulty
- description
- free/paid
- prerequisites
- related practice
- recommended next step

For the MVP, only use the fields needed to make the page useful.

## Future Learning Paths

Learning paths should eventually feel like maps or level-select screens.

A path may connect:

resource -> lesson -> lab -> practice -> next skill

Do not implement the full learning-path system until requested.

## Development Rules

- Make small, understandable changes.
- Prefer reusable components and styles.
- Keep content separate from presentation.
- Preserve accessibility.
- Make layouts responsive.
- Avoid unnecessary dependencies.
- Do not add large frameworks without approval.
- Do not redesign the project direction without approval.
- Do not introduce major new features unless requested.
- Explain significant architectural decisions before implementing them.
- Keep the code readable for a beginner.
- Do not push directly to GitHub without user review unless explicitly instructed.

## Workflow

The intended workflow is:

1. Product/design decisions are made outside the codebase.
2. Permanent project rules live in AGENTS.md.
3. Codex implements small tasks inside VS Code.
4. Changes are reviewed locally.
5. Changes are committed and pushed to GitHub.
6. GitHub Pages publishes the site.
7. The live result is reviewed before the next major feature is built.

## Current Priority

The next development objective is:

Build the shared visual shell and a small MVP containing:

- Homepage
- Watch page
- reusable resource cards
- a small JSON content file
- responsive styling

Do not build later-stage features yet.
