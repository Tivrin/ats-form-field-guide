# ATS Form Field & Career Portal Engineering Guide

[![Validate ATS Guides](https://github.com/Tivrin/ats-form-field-guide/actions/workflows/validate.yml/badge.svg)](https://github.com/Tivrin/ats-form-field-guide/actions/workflows/validate.yml)
[![1-Click Autofill Extension](https://img.shields.io/badge/AI_Job_Copilot-Chrome_|_Edge_|_Firefox_|_Opera-111111?logo=googlechrome&logoColor=FACC15)](https://tivrin.com/extension)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Open-source technical reference and candidate checklist documenting how the **9 dominant global Applicant Tracking Systems (ATS) and hiring form engines** parse resumes, structure date/dropdown schemas, handle multi-step flows, and validate candidate inputs — maintained by [**Tivrin**](https://tivrin.com) (**500,000+ verified direct-employer roles** across **34,000+ employers** in **28 global markets**).

---

## Side-by-Side ATS Architecture Matrix

Full structured data available in [`data/ats-matrix.json`](data/ats-matrix.json) and [`data/ats-matrix.csv`](data/ats-matrix.csv).

| ATS / Form Engine | Common Host Patterns | Architecture | Account Wall | Typical Steps | Date Schema | Full Guide |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **Workday** | `*.myworkdayjobs.com` | Multi-step React SPA | Per-employer tenant | 6 | Segmented `MM/YYYY` spinbuttons | [Workday Guide](guides/workday.md) |
| **Greenhouse** | `job-boards.greenhouse.io` | React v2 SPA / `gh_jid` iframe | None (optional email code) | 1 | Separate Month & Year dropdowns | [Greenhouse Guide](guides/greenhouse.md) |
| **Lever** | `jobs.lever.co` | Single-page + async parser | None | 1 | Free text / card inputs | [Lever Guide](guides/lever.md) |
| **Ashby** | `jobs.ashbyhq.com` | Typed React / GraphQL SPA | None | 1 | ISO `YYYY-MM-DD` / `MM/YYYY` | [Ashby Guide](guides/ashby.md) |
| **iCIMS / Jibe** | `*.icims.com`, `*.jibeapply.com` | Nested iframe wizard | Candidate profile | 4 | `MM/YYYY` / Month+Year selects | [iCIMS Guide](guides/icims.md) |
| **Oracle Taleo & CX** | `*.taleo.net`, `*.oraclecloud.com` | Oracle JET Web Components / Wizard | Email PIN (CX) / Account (Taleo) | 5 | `MM/YYYY` + JET date pickers | [Taleo & CX Guide](guides/taleo.md) |
| **SAP SuccessFactors** | `*.successfactors.com`, `*.sapsf.com` | White-label RMK + accordions | Per-employer + privacy consent | 3 | Locale `DD/MM/YYYY` vs `MM/DD/YYYY` | [SuccessFactors Guide](guides/successfactors.md) |
| **SmartRecruiters** | `jobs.smartrecruiters.com` | Shadow DOM Web Components (`spl-*`) | None (email confirmation) | 2 | `MM/YYYY` experience cards | [SmartRecruiters Guide](guides/smartrecruiters.md) |
| **Google Forms** | `docs.google.com/forms`, `forms.gle` | Multi-section ARIA branching | Only for Drive uploads | 2 | Native `<input type="date">` | [Google Forms Guide](guides/google-forms.md) |

---

## Candidate Checklists & Reusable Schemas

- **[25-Point Universal ATS Resume Parsing Checklist](checklists/resume-ats-parsing-checklist.md)** — Guarantee clean text extraction across Workday, Greenhouse, Lever, Ashby, iCIMS, Taleo, SuccessFactors, and SmartRecruiters.
- **[Master Candidate Pre-Apply Data Kit](checklists/candidate-pre-apply-kit.md)** — Canonical structured JSON profile schema for identity, work authorization, experience dates, education, and portfolio links.

---

## Skip Repetitive Portal Typing — Apply in 1 Click

**Never fill out a career portal again.** [**AI Job Copilot by Tivrin**](https://tivrin.com/extension) supports **Chrome, Microsoft Edge, Mozilla Firefox, and Opera** — autofilling Workday, Greenhouse, Lever, Ashby, iCIMS, Taleo, SuccessFactors, SmartRecruiters, Google Forms, and every company's careers site from one structured profile:

- **Chrome Web Store:** [AI Job Copilot by Tivrin](https://chromewebstore.google.com/detail/ai-job-copilot-by-tivrin/lgbahmiopiikenffpkiddgokmfojeljo) · **Download Desktop & Mobile Apps:** [tivrin.com/download](https://tivrin.com/download)
- **All Browsers (Chrome, Edge, Firefox, Opera):** [tivrin.com/extension](https://tivrin.com/extension)
- **Public Zero-Auth MCP Endpoint:** [`https://tivrin.com/mcp/public`](https://tivrin.com/mcp/public) · **2026 Hiring Pulse Report:** [tivrin.com/reports/hiring-pulse-2026](https://tivrin.com/reports/hiring-pulse-2026)

### Instant Zero-Sign-In Career Tools on Tivrin
- **[ATS Resume vs JD Match Grader](https://tivrin.com/tools/jd-match)** — Compare your resume line-by-line against any target job description to surface exact missing keywords.
- **[AI Cover Letter & Cold Outreach Studio](https://tivrin.com/tools/cover-letter)** — Generate role-specific cover letters, cold hiring-manager emails, and concise LinkedIn notes.
- **[STAR Interview Prep Coach](https://tivrin.com/tools/interview-prep)** — Practice behavioral and technical questions across 7 career tracks with structured STAR+Metrics feedback.
- **[ATS Resume Score](https://tivrin.com/tools/resume-score)** & **[Multi-Currency Offer Compare](https://tivrin.com/tools/offer-compare)**

---

## Related Open-Source Repositories

- [**`Tivrin/ats-resume-and-negotiation-templates`**](https://github.com/Tivrin/ats-resume-and-negotiation-templates) — 18 ATS-verified Markdown, LaTeX & Plaintext resume templates across 6 career tracks + negotiation & cold-email scripts.
- [**`Tivrin/awesome-direct-career-portals`**](https://github.com/Tivrin/awesome-direct-career-portals) — Daily auto-updated directory of 550+ verified global employers' direct career portals.
- [**`Tivrin/tivrin-claude-cursor-skills`**](https://github.com/Tivrin/tivrin-claude-cursor-skills) — Ready-to-install Claude Code Skill, Cursor/Windsurf/Copilot/Cline rules & ChatGPT OpenAPI 3.1 Actions.

---


## Tivrin Live Tools & Feeds (`500,000+` Verified Roles · `28` Markets)

- **100%-Remote Global Jobs XML Feed (`10,700+` roles):** [`https://tivrin.com/feeds/generic-remote.xml`](https://tivrin.com/feeds/generic-remote.xml)
- **Global Visa Sponsor & Eligibility Checker:** [tivrin.com/tools/visa-checker](https://tivrin.com/tools/visa-checker)
- **MCP Server (`tivrin-mcp-server 1.3.1`, 9 Tools):** [Connector Docs](https://tivrin.com/connector) (`npx -y github:Tivrin/tivrin-mcp-server` or `https://tivrin.com/mcp/public`)

## Contributing & License

Pull requests documenting newly observed ATS quirks, localized date formats, or portal field schemas are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md). Licensed under the [MIT License](LICENSE).
