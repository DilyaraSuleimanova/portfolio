# Project memory

## Product intent & audience

- Personal portfolio for Dilyara Suleimanova, KBTU Computer Science student (2024–2028); audience is visitors/recruiters.
- Trilingual: Kazakh, Russian, English; instant language switching without reload, persisted across visits.
- Sections: Home (name, first-person intro/bio, photo, social links), About, Education (KBTU), Skills, Projects, Contact (social cards in dark footer; email removed — contact via social platforms).
- External links (GitHub, WhatsApp, Telegram, LinkedIn) open in new tabs.

## Brand personality & voice

- Professional yet approachable personal brand; first-person, female-voice introduction and bio.

## Visual design & UX direction

- Responsive mobile/tablet/desktop; header nav with section anchors, language switcher in header.
- Dark footer for contact/social cards; project cards with tech tags and "View Code" links; header logo shows "Dilyara"; footer credit updated.
- Polished page title/metadata; single-page anchor navigation.

## Decisions, constraints & rationale

- Vite + React, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); no extra UI packages.
- Content structured as localized text objects (kk/ru/en); no backend, hard-coded data; static build passes.
- Real profile data applied: GitHub https://github.com/DilyaraSuleimanova, LinkedIn https://www.linkedin.com/in/dilyara-suleimanova/.
- Projects/skills derived from her actual public GitHub repos: ADS (C++ algorithms/data structures), OOP (Java coursework), PP2 (Python labs), Web-Dev (HTML/CSS/JS); GitHub-30 fork excluded in favor of original repos.
- Photo swapped to a female student portrait matching the profile voice.

## Open questions & assumptions

- WhatsApp and Telegram links are still placeholders pending real URLs.
- Exact KBTU degree/field/coursework details may need confirmation beyond the 2024–2028 period.
- Language persistence (e.g., localStorage) assumed acceptable.