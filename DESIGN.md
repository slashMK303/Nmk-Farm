# Home

## Mission
Create implementation-ready, token-driven UI guidance for Home that is optimized for consistency, accessibility, and fast delivery across dashboard web app.

## Brand
- Product/brand: Home
- URL: https://smithfieldcattleco.com/?ref=land-book.com
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: clean, functional, implementation-oriented
- Main font style: `font.family.primary=Manuka`, `font.family.stack=Manuka`, `font.size.base=170px`, `font.weight.base=700`, `font.lineHeight.base=127.5px`
- Typography scale: `font.size.xs=9.33px`, `font.size.sm=11px`, `font.size.md=12px`, `font.size.lg=15px`, `font.size.xl=20px`, `font.size.2xl=23px`, `font.size.3xl=40px`, `font.size.4xl=60px`
- Color palette: `color.text.primary=#eeead9`, `color.text.secondary=#c7b8a6`, `color.text.tertiary=#45362d`, `color.text.inverse=#2e2723`, `color.surface.base=#000000`
- Spacing scale: `space.1=10px`, `space.2=20px`, `space.3=30px`, `space.4=40px`, `space.5=625px`
- Radius/shadow/motion tokens: `radius.xs=6px` | `shadow.1=rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `motion.duration.instant=850ms`, `motion.duration.fast=1000ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Include known page component density: buttons (32), links (31), navigation (2).

- Extraction diagnostics: Audience and product surface inference confidence is low; verify generated brand context.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
