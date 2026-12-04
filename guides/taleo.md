# Oracle Taleo & Oracle Recruiting Cloud (CX) — Field Schemas & Candidate Checklist

**Common Host Patterns:** `*.taleo.net`, `*.fa.*.oraclecloud.com/hcmUI/CandidateExperience/*`

Oracle powers two distinct enterprise recruiting generations: classic **Oracle Taleo** (`taleo.net`) and modern **Oracle Recruiting Cloud / HCM CX** (`oraclecloud.com`). Both are common across global banks, telecom, defense, healthcare, energy, and Fortune 500 enterprises.

---

## 1. Portal Flows & Architecture

### A. Oracle Recruiting Cloud (CX — Modern)
1. **Email Verification Gate:** Enter email → receive 6-digit PIN code → unlock application form (no traditional password required).
2. **Inline Tile Editor Architecture:** Resume upload auto-generates collapsed cards for `Work Experience`, `Education`, `Licenses & Certifications`, and `Skills`.
3. **Inline Save-Before-Next Rule:** Tiles with missing required fields display `"Fields to fix: N"` and require clicking **Edit**, fixing the field, and clicking the card's inline **Save** button before the page-level **Next** / **Submit** control activates.
4. **Post-Submit Redirect:** Confirmation often redirects straight to `/my-profile` showing `"Active Job Applications — Applied on DD/MM/YYYY"`.

### B. Classic Oracle Taleo (`taleo.net`)
1. **Per-Employer Account Sign-In** (strict password rules + legacy session cookies).
2. **Multi-Page Server Wizard:** Resume Upload → Personal Information → Work Experience & Education → Additional Questions → E-Signature → Review & Submit.

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Oracle JET Controls** | Custom Web Components (`oj-button`, `oj-input-text`, `oj-select-single`) | Standard `.value = ...` fails unless Oracle JET input/change events propagate cleanly. |
| **Collapsed Profile Tiles** | `.apply-flow-profile-item-tile__summary` showing `Fields to fix: N` | Leaving any tile expanded without clicking its inline **Save** blocks final submission. |
| **National Identifiers (Regional)** | Optional/required country-specific ID blocks when hiring in regulated regions | Ensure format matches the selected country dropdown exactly. |
| **Legacy Taleo Dates** | Separate Month (`Jan..Dec`) and Year (`YYYY`) dropdowns or `MM/DD/YYYY` | Taleo's resume parser frequently drops end dates or sets invalid month indexes on non-standard date formats. |
| **E-Signature** | Exact full-name match string against `First Name + Last Name` from Step 1 | Extra trailing spaces or middle initials cause `"Signature does not match"` validation blocks. |

---

## 3. Top Resume Parsing Traps on Taleo & Oracle CX

1. **Ignoring `"Fields to fix: N"` summary badges:** On Oracle CX, a collapsed Experience or Education tile missing a single required dropdown (such as Country or Degree Level) silently blocks the Submit button.
2. **Non-standard section titles:** Legacy Taleo relies heavily on exact heading labels (`Work Experience`, `Education`, `Skills`). Creative headings like `My Journey` or `Toolbox` frequently drop entire sections.
3. **Complex PDF fonts & ligatures:** Embedded decorative fonts can scramble text into garbled characters during Taleo extraction. Use standard system fonts (Inter, Calibri, Arial, Helvetica, Georgia, or clean Computer Modern in LaTeX).

---

## 4. Candidate Pre-Submit Checklist

- [ ] On Oracle Recruiting Cloud, expand every card showing **`Fields to fix`** and click each card's inline **Save** button before clicking **Submit**.
- [ ] On Taleo, verify your E-Signature matches your Step 1 legal name character-for-character.
- [ ] Run your resume through [Tivrin ATS Resume Score](https://tivrin.com/tools/resume-score) and [ATS JD Match](https://tivrin.com/tools/jd-match) before uploading.
- [ ] Navigate Oracle CX and Taleo multi-step flows cleanly with [AI Job Copilot by Tivrin](https://tivrin.com/extension).
