# SmartRecruiters ATS — Portal Architecture, Field Schemas & Candidate Checklist

**Common Host Patterns:** `jobs.smartrecruiters.com/*`, `careers.smartrecruiters.com/*`, `*/oneclick-ui/*`

SmartRecruiters is used extensively by global retail, SaaS, fintech, consulting, and enterprise technology employers. From a frontend engineering standpoint, SmartRecruiters is notable for its **Shadow DOM Web Component** architecture (`spl-*` custom elements).

---

## 1. Portal Flow & Architecture

- **OneClick UI (`/oneclick-ui/`):** Streamlined 2-step flow:
  1. **Step 1 — Easy Apply & Profile:** Resume dropzone (`Autofill with resume`), Personal Info, Experience, Education, Links, Hiring Manager Message.
  2. **Step 2 — Preliminary Questions & Review:** Employer-specific screening questions, privacy/consent checkboxes, and final Submit.
- **No mandatory password account:** Candidates apply directly with email confirmation and optional SmartProfile link.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Shadow DOM Web Components** | Custom elements (`spl-button`, `spl-input`, `spl-autocomplete`, `spl-select`) with encapsulated `#shadow-root` trees | Standard `document.querySelectorAll("input")` misses fields inside open Shadow DOM roots; deep shadow-root traversal is required. |
| **Resume Autofill Dropzone** | Top drag-and-drop uploader (`PDF`, `DOCX`, `DOC`, `RTF`) | Auto-populates contact, experience, and education blocks cleanly when given a single-column resume. |
| **City / Location Autocomplete** | `spl-autocomplete` backed by geocoded city suggestions | Must pick an item from the live dropdown list; free-typed city strings fail validation. |
| **Experience & Education Cards** | Structured modal/inline editors with `MM/YYYY` dates and `Current` checkboxes | Auto-parsed roles occasionally lose city/country subfields or leave `To` date blank. |
| **Footer Navigation** | `[data-test="footer-next"]`, `[data-test="footer-submit"]`, `spl-button[type="submit"]` | Disabled or triggers scroll-to-error if any Shadow DOM field has an unresolved required constraint. |

---

## 3. Top Resume Parsing Traps on SmartRecruiters

1. **Uncommitted city autocomplete:** Typing your city without clicking the geocoded dropdown result leaves the location invalid.
2. **Graphics/charts in resume PDFs:** SmartRecruiters renders an inline document preview for recruiters AND extracts plain text for search filters — vector charts or skill bars degrade text extraction.
3. **Leaving the `"Message to the Hiring Team"` blank:** SmartRecruiters places this short note prominently at the top of the recruiter review card — a concise 3-line tailored note materially increases callback rates.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Select your exact city from SmartRecruiters' geocoded autocomplete dropdown.
- [ ] Inspect every auto-parsed Experience and Education card for accurate `MM/YYYY` dates.
- [ ] Add a crisp 3-sentence note in **Message to the Hiring Team** drafted with [Tivrin Cover Letter Studio](https://tivrin.com/tools/cover-letter).
- [ ] Autofill Shadow DOM SmartRecruiters forms in 1 click using [AI Job Copilot by Tivrin](https://tivrin.com/extension).
