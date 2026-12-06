# Roadmap

State checked on 2026-12-06, right after the remix: 19 test files and 230 tests pass, the preview
serves, demo sign-in works for a student and for a teacher, and a lesson opens with all its tabs and
no console errors. The copy is intact.

## Open

- [x] Combine presentation slides 3–4 into one stage I overview with all six topic groups and four outcomes.
- [ ] Replace the merged slide's image — waiting for the user to resend the missing attachment.

- [x] Transform the landing into an editorial course website; verified both course links, five languages, themes and 320–1440px screens.

- [x] Improve `/presentation`: add the main topics of both stages, student/AI robot imagery,
      and refine the slide design; verify navigation and small-screen layouts.
- [x] Redesign slide 4 with the main stage I topics, including CustDev interviews; verified all five languages at 390, 714 and 1440px, navigation and 17 existing tests.
- [x] Replace slide 4 blocks 05–06 with backend deployment, Kazakhstan hosting, security and Pitch Day defence; verified five languages at 390, 714 and 1440px and 17 existing tests.
- [x] Add marketing, science and startup to slide 7 alongside its engineering topics; verified five languages at 390, 714 and 1440px, navigation and 17 existing tests.
- [x] Update slide 6's three-year path to include marketing, science and startup; verified five languages at 390, 714 and 1440px, navigation and 17 existing tests.

- [ ] Direction for this remix — asked the user: own course / run for real students / explore the
      demo first / trim it down. Everything below waits on this except the publish fixes.

## Must fix before publishing

- [ ] `wrangler.jsonc` still names the **original** project's D1 database (`proto-ai-lms`) and R2
      bucket (`proto-ai-files`). This remix needs its own, created with
      `wrangler d1 create` and `wrangler r2 bucket create`, or it will fail or write into the
      original project's data.
- [ ] `GOOGLE_CLIENT_ID` in `wrangler.jsonc` is the original project's OAuth client — replace it or
      clear it so the Google button is hidden.
- [ ] Keep `LMS_DEMO=0` on the real site (it is already set); demo people and one-click logins stay
      off there. Locally the demo stays on so the app can be explored.
- [ ] `ANTHROPIC_API_KEY` is not set anywhere, so the AI assistant runs in its offline mode. Add it
      as a server secret only if AI answers are wanted.

## Later, once the direction is set

- [ ] Fill in whatever the chosen direction needs (course content and branding, or the campus setup
      for real groups, or the cut-down feature set).
