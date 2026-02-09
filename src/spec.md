# Specification

## Summary
**Goal:** Let users create and share personalized Valentine proposal links, and allow anyone with the link to view the proposal in a Valentine-themed design.

**Planned changes:**
- Build a “Create proposal link” form to collect recipient name, proposal message, and optional sender name, then generate a shareable URL with one-click copy.
- Add a public proposal view page that loads and displays proposal data by unique identifier, with a friendly not-found/invalid state.
- Implement a single Motoko actor backend with stable storage to create proposals (returning a unique id) and fetch proposals by id (returning none when missing), including basic input validation.
- Apply a cohesive Valentine-themed Tailwind design system across pages (warm reds/pinks/cream; avoid blue/purple).
- Add and use frontend static Valentine assets from `frontend/public/assets/generated` (e.g., background/hero and an icon), with no backend image serving.

**User-visible outcome:** A user can write a personalized Valentine proposal, generate and copy a unique link, share it, and recipients can open the link to see the styled proposal message without signing in.
