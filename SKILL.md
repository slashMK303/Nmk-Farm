---
name: design-system-home
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# Home

## Mission
Deliver implementation-ready design-system guidance for Home that can be applied consistently across dashboard web app interfaces.

## Brand
- Product/brand: Home
- URL: https://smithfieldcattleco.com/?ref=land-book.com
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Manuka`, `font.family.stack=Manuka`, `font.size.base=40px`, `font.weight.base=700`, `font.lineHeight.base=38px`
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
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
