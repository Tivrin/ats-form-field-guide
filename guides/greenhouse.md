# Greenhouse ATS — Portal Architecture, Field Schemas & Candidate Checklist

**Common Host Patterns:** `job-boards.greenhouse.io`, `boards.greenhouse.io`, `boards.eu.greenhouse.io`, embedded custom company career pages (`gh_jid=` query param)

Greenhouse powers thousands of high-growth technology, fintech, AI, and global product companies. Applications typically render on a single scrollable page with dynamic async comboboxes and employer-specific screening fields.

---

## 1. Portal Flow & Architecture

- **Single-Page Application (`job-boards.greenhouse.io` React v2)** or classic server-rendered embed (`boards.greenhouse.io`).
- **Zero account wall:** Candidates apply immediately with name, email, phone, resume, and custom questions.
- **Email verification codes:** Some employers enable a one-time security code sent via email right before final confirmation.
- **Custom domain embeds:** Many companies iframe Greenhouse directly into `company.com/careers` using `gh_jid`.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Core Contact** | `first_name`, `last_name`, `email`, `phone` | Generally clean standard inputs; international phone fields sometimes use a separate country flag selector. |
| **Location Autocomplete** | Async city/region combobox (`react-select` in v2) | Typing `London` without picking the resolved autocomplete option can fail required-field validation. |
| **Education Comboboxes** | Async searchable `School`, `Degree`, `Discipline` + Month/Year dropdowns | Custom degrees or non-US schools may need the closest standardized match or `Other`. |
| **Resume & Cover Letter** | File upload (`.pdf`, `.doc`, `.docx`, `.txt`, `.rtf`), Paste text, or Dropbox/Google Drive | Uploading triggers instant preview + optional field autofill; always verify parsed text didn't overwrite clean entries. |
| **Custom Screening Questions** | Single-select `react-select`, multi-select checkboxes, short text, long text | URL questions (`LinkedIn Profile`, `GitHub`, `Portfolio`) frequently enforce `https://` protocol prefixes. |
| **Demographic / EEO** | Optional standardized US/UK compliance selects at bottom of page | Independent from hiring manager review; supports explicit `Decline to self-identify` selections. |

---

## 3. Top Resume Parsing Traps on Greenhouse

1. **Missing `https://` on URL fields:** Entering `linkedin.com/in/handle` without `https://` fails strict URL regex validators on v2 boards.
2. **Unselected `react-select` dropdowns:** Greenhouse v2 uses custom ARIA comboboxes rather than native `<select>` elements; pressing Enter or clicking the matching listbox option is required to commit the value.
3. **Oversized portfolios inside resume PDFs:** Keep resume PDFs cleanly structured and under 5 MB; host heavy case studies on external links.
4. **Iframe focus scrolling:** On embedded corporate career sites, validation error banners can appear near the top of the iframe out of the main viewport.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Include full `https://` URLs for LinkedIn, GitHub, and portfolio fields.
- [ ] Confirm every `react-select` dropdown displays a committed pill/value rather than plain search text.
- [ ] Tailor a focused cover letter or intro note for the role using [Tivrin Cover Letter Studio](https://tivrin.com/tools/cover-letter).
- [ ] Audit keyword overlap against the Greenhouse JD with [Tivrin ATS JD Match](https://tivrin.com/tools/jd-match).
- [ ] Autofill Greenhouse boards and custom career embeds in 1 click via [AI Job Copilot by Tivrin](https://tivrin.com/extension).
