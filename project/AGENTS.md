# AGENTS.md

# Project: Trilingual Personal Portfolio Website

## 1. Project Overview

Build a responsive personal portfolio website for a Computer Science student at KBTU (Kazakh-British Technical University).

The website introduces the student, presents educational information, technical skills, and completed or ongoing projects.

The website must support three languages:
- Kazakh (KK)
- Russian (RU)
- English (EN)

## 2. Design Requirements

- Use a clean and minimal visual style.
- Maintain consistent spacing, typography, and colors.
- Use a responsive layout for desktop, tablet, and mobile.
- Use a two-column introduction layout on larger screens.
- Stack introduction content vertically on mobile.
- Display social buttons directly in the introduction section.
- Use a two-column social button layout on smaller screens when appropriate.
- Use reusable styles and components where possible.
- Provide visible hover and focus states for interactive elements.

### Important Design Restrictions

- Do not add unnecessary pages.
- Do not add login, registration, or user accounts.
- Do not add a backend or database.
- Do not add features outside the agreed project scope.

## 3. Language Switching

The website must support KK, RU, and EN.

Store translations in separate JSON files:

- `kk.json`
- `ru.json`
- `en.json`

Requirements:
- All visible website text must have translations.
- Language switching must update the entire interface.
- The selected language must be saved in localStorage.
- Restore the saved language when the visitor returns.
- Use English as the default language.
- Validate the saved language before applying it.
- Do not reload the entire page unnecessarily when switching languages.

Suggested language structure:

```json
{
  "hero": {
    "greeting": "Hello, I'm",
    "description": "Computer Science Student at KBTU"
  },
  "sections": {
    "education": "Education",
    "skills": "Technical Skills",
    "projects": "Projects"
  }
}
```

Use equivalent keys in the Kazakh and Russian translation files.

## 4. Code Organization

Use a clear and maintainable folder structure.

Suggested structure:

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── language.js
├── translations/
│   ├── kk.json
│   ├── ru.json
│   └── en.json
├── assets/
│   ├── images/
│   └── icons/
├── AGENTS.md
└── README.md
```

Keep responsibilities separated:
- HTML: website structure.
- CSS: visual presentation and responsive behavior.
- JavaScript: interactions and language switching.
- JSON: translated content.

Avoid duplicating code and keep functions small and understandable.

## 5. Functional Requirements

The implementation must satisfy:

- FR-01: Display the student's name, introduction, and personal description.
- FR-02: Support switching between Kazakh, Russian, and English.
- FR-03: Display KBTU education information.
- FR-04: Display technical skills and technologies.
- FR-05: Display projects with descriptions, technologies, and links.
- FR-06: Display GitHub, WhatsApp, Telegram, and LinkedIn buttons in the introduction.
- FR-07: Present content in a single continuous page without a navigation menu.
- FR-08: Open external social and project links correctly.

## 6. Non-Functional Requirements

- Performance: Main content should load within 3 seconds under normal network conditions.
- Responsiveness: Support mobile, tablet, and desktop screens.
- Compatibility: Support modern Chrome, Firefox, Safari, and Edge browsers.
- Usability: Provide a simple and intuitive interface.
- Maintainability: Keep code organized and reusable.
- Security and Privacy: Never expose passwords, API keys, private tokens, or unnecessary personal information.


## 7. Development Rules for AI Agents

Before modifying the project:

1. Inspect the existing project structure.
2. Read this file and follow its instructions.
3. Understand existing code before making changes.
4. Reuse existing components, styles, and functions where possible.
5. Avoid rewriting working code unnecessarily.

When implementing changes:

1. Keep the implementation simple and beginner-friendly.
2. Use semantic HTML elements.
3. Follow consistent naming conventions.
4. Avoid unnecessary dependencies.
5. Do not invent personal information or external URLs.
6. Preserve existing functionality.
7. Make sure all three languages remain synchronized.
8. Do not introduce features outside the requirements without approval.

After modifications:

1. Check for JavaScript errors.
2. Test language switching.
3. Test all external links.
4. Test responsive layouts.
5. Verify that all required content is translated.
6. Check that no private information or credentials are exposed.
7. Summarize modified files and remaining issues.