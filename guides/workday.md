# Workday ATS — Portal Architecture, Field Schemas & Candidate Checklist

**Common Host Patterns:** `*.myworkdayjobs.com`, `*.myworkday.com`, `*.myworkdaysite.com`

Workday is the most widely deployed enterprise ATS among Fortune 500, global technology, consulting, and financial institutions. Unlike single-page startup ATS forms, Workday runs a tenant-isolated 6-step application state machine.

---

## 1. Standard 6-Step Multi-Page Flow

1. **Sign-In / Create Account** — Per-company tenant account (credentials are not shared across different employers' Workday tenants).
2. **My Information** — Legal name, address, country/phone device type, referral source ("How Did You Hear About Us?"), previous employment flag.
3. **My Experience** — Resume upload + repeatable `Work Experience` (`Add` / `Add Another`), `Education`, `Languages`, `Skills`, and `Websites` blocks.
4. **Application Questions** — Role-specific screening questionnaires (work authorization, sponsorship, notice period, relocation, compensation expectations).
5. **Voluntary Disclosures / Self-Identify** — Region-specific compliance forms (EEO/OFCCP in the US, disability/veteran forms, diversity disclosures).
6. **Review & Submit** — Read-only verification screen with section edit links and final confirmation ID.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Step Progress** | `[data-automation-id="progressBarActiveStep"]`, `[aria-current="step"]` | Each step renders fresh DOM nodes after clicking **Save and Continue**. |
| **Date Inputs** | Segmented spinbuttons (`MM/YYYY` or `MM/DD/YYYY`) inside `dateSectionMonth`, `dateSectionDay`, `dateSectionYear` | Standard `YYYY-MM-DD` pasting often fails; Workday expects segment-by-segment numeric input or `MM/YYYY` format. |
| **Repeatable Blocks** | `workExperienceSection` / `educationSection` with explicit `Add` / `Add Another` controls | Resume auto-parse frequently merges two roles at the same employer or drops `Currently Work Here` checkboxes. |
| **Searchable Comboboxes** | Typeahead multi-select pills for `Skills`, `School`, `Field of Study`, `Country` | Typing a value without selecting the dropdown option leaves the underlying state empty on validation. |
| **Phone & Country Code** | Separate `Country Phone Code` combobox + `Phone Device Type` + local digits | Including `+1` or `+44` inside the local digits field triggers format validation errors. |

---

## 3. Top Resume Parsing Traps on Workday

1. **Multi-column layouts & text boxes:** Workday's parser reads left-to-right across column boundaries, scrambling job titles with sidebar skills.
2. **Header/footer contact info:** Placing email, phone, or LinkedIn inside Word/PDF headers causes `My Information` fields to stay blank.
3. **Ambiguous date ranges:** Use `MMM YYYY – MMM YYYY` or `MM/YYYY – Present` (for example `Jan 2023 – Present`). Avoid seasons (`Summer 2025`) or single years (`2023–2025`).
4. **Overlapping promotions at one company:** Repeat the company name on each promoted title block or inspect `My Experience` carefully after upload.
5. **File naming & format:** Standard single-column `.pdf` or `.docx` under 5 MB with selectable text (no rasterized Canva/Figma exports).

---

## 4. Candidate Pre-Submit Checklist

- [ ] Verify every auto-parsed **Work Experience** entry has the exact title, employer, `MM/YYYY` start/end dates, and `I currently work here` flag.
- [ ] Confirm **Phone Device Type** (`Mobile`) and **Country Phone Code** are populated separately from the phone number.
- [ ] Double-check searchable comboboxes (**School**, **Degree**, **Skills**, **Source**) show selected chips rather than raw text.
- [ ] Match required JD keywords truthfully before uploading via [Tivrin ATS JD Match](https://tivrin.com/tools/jd-match).
- [ ] Speed through all 6 steps cleanly from a single saved profile with [AI Job Copilot by Tivrin](https://tivrin.com/extension).
