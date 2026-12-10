---
name: ux-design
description: Evaluate or improve Artigiani visitor flows, navigation, accessibility, and interaction feedback. Use for @ux-design, UX audits, and usability fixes. Leave purely visual polish to ui-design.
---

# Artigiani UX design

Identify the visitor's starting point, goal, and observable sign of success. For a bare `@ux-design`, review the journey from the homepage gallery to a design detail and onward to an inquiry. Keep audits and proposals read-only. For a requested fix, change the smallest part of the flow that resolves the problem.

Work from the frontend root containing `src/app`. Follow `AGENTS.md` and its applicable rules. Trace the actual links, controls, and destinations before recommending a new route or action.

## Check the affected journey

- **Navigation** — Follow Gallery from another route to `/#gallery`. Check that the menu closes and the destination is visible. In `MobileNavbar`, test Tab, Shift+Tab, Escape, focus return, and scrolling after dismissal.
- **Artwork discovery** — Follow a `DesignGallery` link to `/designs/[slug]`. Confirm the title and imagery match the selection. Use Back and check whether visitors can resume browsing where they left off.
- **Products** — Open a product detail, verify the selected piece and inquiry subject, then close it and reopen a different piece. Check focus containment, return to the trigger, and access to actions on short screens. For catalogue links, verify the intended PDF and page where supported.
- **Contact** — Inspect `src/app/contact` for available channels. If the form is disabled, check that visitors can find a working alternative before trying to type. Verify email and phone destinations without sending a message or placing a call. Opening a draft does not establish delivery.

## Verify and report

Exercise the relevant path at phone and desktop widths, including keyboard-only use. For animated sections, check that reduced motion leaves content and controls accessible. Recheck the original point of friction after a fix.

Lead with the most consequential obstacle. Give the route, reproduction steps, visitor impact, and smallest useful correction. Separate observed behavior from source-based concerns and identify any states you could not test.
