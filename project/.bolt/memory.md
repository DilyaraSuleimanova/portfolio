# Project memory

## Product intent & audience

- Personal portfolio for Dilyara Suleimanova, KBTU Computer Science student (2024–2028); audience is visitors/recruiters.
- Trilingual: Kazakh, Russian, English; instant language switching without reload, persisted across visits.
- Sections: Home (name, first-person intro/bio, photo, social links), About, Education (KBTU + high school), Skills, Projects, Contact (social cards in dark footer; email removed — contact via social platforms).
- External links (GitHub, WhatsApp, Telegram, LinkedIn) open in new tabs.
- Career goal stated on site: becoming an Android developer.

## Brand personality & voice

- Professional yet approachable personal brand; first-person, female-voice introduction and bio.

## Visual design & UX direction

- Responsive mobile/tablet/desktop; header nav with section anchors, language switcher in header.
- Dark footer for contact/social cards; project cards with tech tags and "View Code" links; header logo shows "Dilyara".
- Polished page title/metadata; single-page anchor navigation.
- Slide-up entrance animation on main sections, with prefers-reduced-motion fallback for accessibility.

## Decisions, constraints & rationale

- Vite + React, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); no extra UI packages.
- Content structured as localized text objects (kk/ru/en); no backend, hard-coded data; static build passes and type-checks.
- Real profile data applied: GitHub https://github.com/DilyaraSuleimanova, LinkedIn https://www.linkedin.com/in/dilyara-suleimanova/, Telegram https://t.me/disul, WhatsApp +7 777 7315544.
- Profile photo is the user-uploaded `IMG_2107.JPG` (replaces prior stock portrait), used in intro and contact areas.
- Education includes high school: M. Gandhi Specialized Lyceum No. 92 (М.Ганди атындағы №92 мамандандырылған лицей / специализированный лицей №92 имени М.Ганди), localized in all three languages.
- Completed coursework listed: ADS in C++, OOP in Java, Programming Principles in C++ and Python.
- Projects/skills derived from her actual public GitHub repos: ADS (C++ algorithms/data structures), OOP (Java coursework), PP2 (Python labs), Web-Dev (HTML/CSS/JS); GitHub-30 fork excluded in favor of original repos.

## Open questions & assumptions

- Exact KBTU degree/field/coursework details may need confirmation beyond the 2024–2028 period.
- Language persistence (e.g., localStorage) assumed acceptable.
- Android developer career goal currently self-stated; specific roadmap/learning projects for Android not yet on site.