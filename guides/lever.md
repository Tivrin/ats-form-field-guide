# Lever ATS — Portal Architecture, Field Schemas & Candidate Checklist

**Common Host Patterns:** `jobs.lever.co/*`, `jobs.eu.lever.co/*`

Lever is a widely adopted ATS for engineering-led startups, mid-market SaaS, and global remote teams. Its candidate application form lives on a single predictable route (`/company/posting-id/apply`).

---

## 1. Portal Flow & Architecture

- **Single-page form** with zero mandatory account creation.
- **Resume-first upload at top of page:** Dropping a resume immediately triggers Lever's server-side resume parser to populate Full Name, Email, Phone, Current Company, and Links.
- **Custom question cards:** Employers append structured card groups (`cards[...]`) covering work authorization, salary expectations, technical links, and short written prompts.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Resume Upload** | `input[type="file"]` at top of form (`PDF`, `DOCX`, `DOC`, `TXT`, `RTF`) | Lever parses the resume asynchronously and overwrites form fields seconds after upload — wait for parsing to finish before editing fields below. |
| **Full Name** | Single `name="name"` input (not split into First/Last) | Ensure your resume's top line contains your full name cleanly without credentials or emojis so auto-parse doesn't pollute the field. |
| **Current Company** | `name="org"` | Auto-parsed from the first employer block; can misfire if education appears above work experience. |
| **Links Group** | `urls[LinkedIn]`, `urls[GitHub]`, `urls[Twitter]`, `urls[Portfolio]`, `urls[Other]` | Expects full valid `https://` URLs. |
| **Custom Cards** | Radio groups, checkboxes, dropdowns, textareas, and date inputs | Required cards highlight inline on validation failure; `Additional information` textarea accepts a crisp cover note. |

---

## 3. Top Resume Parsing Traps on Lever

1. **Race condition after upload:** Editing `Full Name` or `Email` while Lever's parser is still spinning causes the parser response to overwrite your manual edits 2–3 seconds later.
2. **Education listed above experience for experienced candidates:** Lever may pull your university name into `Current company`.
3. **Icons or decorative symbols next to email/phone:** Unicode glyph icons or SVG badges embedded in PDFs can break email/phone extraction.
4. **Missing links in plain text:** Always keep clickable hyperlink text clean (`https://github.com/username`) so Lever populates the dedicated link fields automatically.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Upload your resume first, wait 2–3 seconds for Lever's auto-parse banner to complete, then verify `Full name`, `Email`, `Phone`, and `Current company`.
- [ ] Populate `Additional information` with a 3-sentence role-specific pitch generated via [Tivrin Cover Letter Studio](https://tivrin.com/tools/cover-letter).
- [ ] Verify resume keyword alignment with [Tivrin ATS JD Match](https://tivrin.com/tools/jd-match).
- [ ] Complete Lever applications in 1 click using [AI Job Copilot by Tivrin](https://tivrin.com/extension).
