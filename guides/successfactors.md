# SAP SuccessFactors (RMK / Jobs2Web) — Field Schemas & Candidate Checklist

**Common Host Patterns:** `*.successfactors.com`, `*.successfactors.eu`, `*.sapsf.com`, `*.sapsf.eu`, `*.jobs2web.com`, and white-label corporate career portals (`careers.company.com` embedding SuccessFactors RMK)

SAP SuccessFactors Recruiting Management (RCM) and Recruiting Marketing (RMK) power tens of thousands of multinational enterprises across industrial engineering, pharmaceuticals, automotive, consulting, banking, and consumer brands.

---

## 1. Portal Flow & Architecture

1. **White-Label RMK Job Page (`jobs2web`):** Displays role description and `#applyOption-top-manual` / `Apply Now` controls (often offering Apply with LinkedIn vs Apply Manually).
2. **Candidate Profile Login Wall:** Per-company SuccessFactors account creation (email + strict alphanumeric/symbol password + privacy consent checkbox).
3. **Accordion-Based Profile Form:** Expandable collapsible panels (`My Documents`, `Profile Information`, `Previous Employment`, `Formal Education`, `Job-Specific Information`).

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Collapsible Accordions** | Expand/collapse profile panels with server-validated required stars (`*`) | Hidden required fields inside collapsed accordions frequently trigger top-of-page `"Please complete all required fields"` alerts without auto-expanding the panel. |
| **Country-Specific Picklists** | Dependent hierarchical picklists (`Country/Region → State → City` or `Currency → Salary`) | Picklists reload asynchronously when parent selection changes. |
| **Date Pickers** | Locale-dependent `DD/MM/YYYY` (EU/APAC) vs `MM/DD/YYYY` (US) calendar inputs | Pasting the opposite day/month order silently fails validation or stores an unintended date. |
| **Document Uploads** | Separate slots for **Resume / CV** and **Cover Letter** (typically 5 MB cap, `.pdf`/`.docx`) | Uploading a resume optionally triggers profile parsing, which can overwrite previously saved corporate profile fields. |
| **Privacy & Data Retention** | Required Data Privacy Consent Statement modal or checkbox | Blocking modals must be accepted once per tenant before the apply button unlocks. |

---

## 3. Top Resume Parsing Traps on SuccessFactors

1. **Collapsed accordion validation errors:** Always open every accordion panel (`Profile Information`, `Previous Employment`, `Formal Education`, `Job-Specific Information`) to confirm zero red asterisks remain unfilled.
2. **Locale date mismatch:** Check the placeholder hint (`DD/MM/YYYY` vs `MM/DD/YYYY`) on each SuccessFactors portal before typing start/end dates.
3. **Overwriting clean profile fields on repeat applications:** When applying to a second role at the same enterprise, verify whether uploading a tailored resume replaces existing structured fields cleanly.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Accept the Data Privacy Consent modal and expand all profile accordion sections before submitting.
- [ ] Verify date fields match the portal's displayed locale format (`DD/MM/YYYY` vs `MM/DD/YYYY`).
- [ ] Tailor a focused cover letter for the dedicated Cover Letter slot via [Tivrin Cover Letter Studio](https://tivrin.com/tools/cover-letter).
- [ ] Autofill SuccessFactors white-label portals in 1 click using [AI Job Copilot by Tivrin](https://tivrin.com/extension).
