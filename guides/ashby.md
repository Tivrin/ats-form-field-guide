# Ashby ATS — Portal Architecture, Field Schemas & Candidate Checklist

**Common Host Patterns:** `jobs.ashbyhq.com/*`, custom company domains backed by Ashby embeds

Ashby is the fastest-growing modern ATS across AI labs, developer-tools companies, and venture-backed global startups. Its forms run on a strict React/TypeScript schema with immediate client- and server-side validation.

---

## 1. Portal Flow & Architecture

- **Clean single-page SPA** with zero account registration wall.
- **Tab-switched posting view:** `Overview` tab displays the job description; `Application` tab mounts the live form (`#application` / `/application`).
- **Typed schema fields:** Every employer question carries a strict GraphQL/JSON field type (String, Email, Phone, URL, Boolean Yes/No button pair, Single-Select, Multi-Select, Date, File).

---

## 2. Field Schemas & Input Mechanics

| Field Category | DOM / UI Pattern | Parsing & Input Quirks |
| :--- | :--- | :--- |
| **Autofill from Resume** | Dedicated top dropzone (`Autofill from resume`) separate from or linked to the required `Resume` attachment | Dropping a clean single-column PDF populates core contact + links cleanly without breaking custom fields. |
| **Yes / No Booleans** | Styled twin `<button>` toggles (`Yes` / `No`) instead of `<input type="radio">` | Keyboard/assistive tools and autofillers must target ARIA pressed/selected button states rather than native radios. |
| **Location Field** | Structured city/region typeahead | Requires choosing a suggested match when configured with strict location validation. |
| **URL & Handle Inputs** | Strict URL validators (`https://...`) | Trailing whitespace or missing protocol schemes trigger immediate red field borders. |
| **Custom Long-Form Prompts** | Multi-line `<textarea>` blocks for technical/role questions | Ashby teams frequently screen heavily on these concise written prompts — avoid generic boilerplate. |

---

## 3. Top Resume Parsing Traps on Ashby

1. **Treating Yes/No toggle buttons as optional:** Required boolean toggles (work authorization, relocation, hybrid attendance) silently block submission until explicitly toggled.
2. **Uploading scanned/image PDFs:** Image-only PDFs fail text extraction for both the autofill helper and downstream recruiter search indexing inside Ashby.
3. **Leaving the top resume autofill unattached to the formal Resume field:** Confirm the formal **Resume** attachment chip shows your uploaded filename before submitting.

---

## 4. Candidate Pre-Submit Checklist

- [ ] Confirm your resume filename is visible in the required **Resume** upload field (not just dragged onto the page).
- [ ] Check every **Yes / No** button pair and typeahead location field for active selection state.
- [ ] Prepare concise, metric-backed answers for Ashby's custom prompts using [Tivrin STAR Interview Prep](https://tivrin.com/tools/interview-prep) and [ATS JD Match](https://tivrin.com/tools/jd-match).
- [ ] Autofill Ashby forms instantly via [AI Job Copilot by Tivrin](https://tivrin.com/extension).
