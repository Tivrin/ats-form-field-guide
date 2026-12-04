# Google Forms Hiring & Campus Forms — Field Schemas & Candidate Checklist

**Common Host Patterns:** `docs.google.com/forms/d/e/*/viewform`, `forms.gle/*`

High-growth startups, founder-led hiring drives, university campus placement cells, hackathons, and boutique consulting/finance teams frequently run screening applications through **Google Forms**. Because Google Forms does not use native HTML `<select>` or `<input type="radio">` controls for most choices, its DOM behavior differs sharply from enterprise ATS portals.

---

## 1. Portal Flow & Architecture

- **Single-page or multi-section branching wizard:** Sections advance via `[role="button"]` (`Next` / `Continue`) and conclude with `Submit`.
- **Optional Google Sign-In Gate:** Forms containing **File Upload** questions (Google Drive resume uploads) or `"Limit to 1 response"` require an active Google account session.
- **Zero built-in resume parser:** Every structured answer (name, email, phone, graduation year, links, compensation, notice period, portfolio) is submitted directly into the hiring team's Google Sheet.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Input & Validation Quirks |
| :--- | :--- | :--- |
| **Question Wrapper** | `[role="listitem"]` with question heading + required red asterisk (`*`) | Validation errors render inline inside `[role="alert"]` / `.freebirdFormviewerComponentsQuestionBaseValidationError`. |
| **Short & Paragraph Text** | `<input type="text">`, `<input type="email">`, `<textarea>` | Employers often attach hidden regex or numeric validators (e.g. digits-only phone, number-only experience years, `https://` URL check, minimum word count). |
| **Multiple Choice / Checkboxes** | Custom ARIA `[role="radio"]` and `[role="checkbox"]` (`aria-checked="true|false"`) | Not native `<input>` tags; programmatic tools must dispatch real click events on the ARIA control. |
| **Dropdowns** | Custom ARIA `[role="listbox"]` + `[role="option"]` overlay portal | Options mount dynamically when opened; clicking the listbox trigger first is required before selecting an option. |
| **Date Inputs** | Native `<input type="date">` (`YYYY-MM-DD`) or segmented Day/Month/Year inputs | Displayed format follows browser locale while underlying input expects ISO `YYYY-MM-DD`. |
| **Resume Links vs Drive Uploads** | Either Google Drive upload button or a URL field asking for a shareable link | If asked for a Google Drive resume link, set sharing to **"Anyone with the link — Viewer"** before pasting. |

---

## 3. Top Candidate Mistakes on Google Forms Hiring Flows

1. **Private Google Drive resume links:** Submitting a restricted Drive URL guarantees the recruiter sees `"Access Denied"` in their tracking sheet.
2. **Typing text into numeric-validated fields:** Writing `"3 years"` or `"12 LPA"` inside a number-only field (`Years of experience` / `Expected CTC`) fails regex validation — enter clean numbers when prompted.
3. **Closing multi-section forms mid-way without sign-in:** Unauthenticated Google Forms sessions can lose draft progress on browser refresh.
4. **Submitting under a personal nickname email:** Double-check which Google account is shown at the top banner (`Switch account`) when the form records your email automatically.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Confirm the signed-in email shown at the top of the form matches the professional email on your resume.
- [ ] Verify any pasted Google Drive / Notion / GitHub portfolio link opens cleanly in an incognito browser tab.
- [ ] Prepare concise, quantified answers to open-ended screening prompts using [Tivrin STAR Interview Prep](https://tivrin.com/tools/interview-prep) and [ATS JD Match](https://tivrin.com/tools/jd-match).
- [ ] Autofill multi-section Google Forms cleanly in 1 click using [AI Job Copilot by Tivrin](https://tivrin.com/extension).
