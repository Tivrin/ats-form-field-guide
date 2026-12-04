# iCIMS & Jibe Cloud ATS — Portal Architecture, Field Schemas & Candidate Checklist

**Common Host Patterns:** `*.icims.com`, `careers-*.icims.com`, `*.jibeapply.com`

iCIMS powers major enterprise healthcare, retail, logistics, manufacturing, telecom, and global corporate hiring portals. Its signature engineering quirk is nested iframe isolation combined with multi-step session cookies.

---

## 1. Portal Flow & Architecture

- **Nested Iframe Wrapper:** Even when hosted on a corporate subdomain (`careers.company.com`), the actual application form frequently runs inside `#icims_content_iframe`.
- **Jibe Cloud Frontend (`*.jibeapply.com`):** Modern iCIMS portals place a responsive job search & landing page in front of the core iCIMS application steps.
- **Multi-Step Wizard:** Email lookup / Login → Candidate Profile & Resume Upload → Job-Specific Questions → EEO / Compliance → Review & Submit.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Form Isolation** | Same-origin or cross-origin `iframe` (`#icims_content_iframe`) | Browser extensions and accessibility tools must inject into child frames (`all_frames: true`) rather than only the top document. |
| **Navigation Controls** | `.iCIMS_PrimaryButton`, `#quesp_form_submit_i` | Button labels vary between `Continue`, `Submit Profile`, `Next`, and `Submit Application`. |
| **Phone & Address Blocks** | Structured type (`Mobile`/`Home`), country dropdown, state/province dynamic dependent select | Changing `Country` triggers a DOM reload of the `State/Province` dropdown — fill Country first. |
| **Work & Education Grids** | Repeatable server-rendered fieldsets with `MM/YYYY` or separate Month + Year `<select>` elements | Resume parsing may truncate long employer descriptions or leave `End Date` empty on past roles. |
| **Session Timeouts** | Server-side session cookies | Leaving a long questionnaire idle for >20 minutes can clear unsaved form steps on submit. |

---

## 3. Top Resume Parsing Traps on iCIMS

1. **Tables and nested columns:** Legacy iCIMS parsers flatten HTML/PDF tables unpredictably, causing skills and dates to shift into wrong experience blocks.
2. **Dependent Country → State dropdown timing:** Selecting Country refreshes the State list asynchronously; verify State/Province didn't reset to blank.
3. **Special characters in filenames:** Avoid spaces, parentheses, or symbols in resume filenames (`FirstName_LastName_Resume.pdf` is safest).
4. **Popup/cookie blockers:** Strict third-party cookie blocking can break cross-domain iCIMS iframe logins on branded corporate domains.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Name your resume cleanly (`FirstName_LastName_Resume.pdf`) using single-column formatting with standard headings (`Experience`, `Education`, `Skills`).
- [ ] Fill **Country** before **State/Province** and verify dependent dropdowns stick.
- [ ] Review all parsed work/education dates and remove truncated parser artifacts.
- [ ] Run an ATS check via [Tivrin ATS JD Match](https://tivrin.com/tools/jd-match) and autofill smoothly across iframe steps with [AI Job Copilot by Tivrin](https://tivrin.com/extension).
