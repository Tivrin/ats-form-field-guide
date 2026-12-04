# 25-Point Universal ATS Resume Parsing Checklist

Every enterprise ATS parser (Workday, Greenhouse, Lever, Ashby, iCIMS, Taleo, SuccessFactors, SmartRecruiters) extracts raw text from your file before mapping lines into structured database fields. Passing all 25 checks below ensures zero silent parsing failures across every major portal.

## File Format & Encoding
1. Submit a text-selectable **`.pdf`** (or **`.docx`** when explicitly requested) generated directly from Word, Google Docs, or LaTeX — never an image scan or rasterized design export.
2. Keep file size under **2 MB** (safely under the 5 MB hard cap enforced by Workday, iCIMS, Taleo, and SuccessFactors).
3. Use a clean, ASCII-safe filename: `FirstName_LastName_Role_Resume.pdf` (no spaces, brackets, or special characters).
4. Test raw text extraction before applying: open your PDF, press `Ctrl+A` / `Cmd+A`, copy, and paste into a plain text editor — verify reading order is 100% linear top-to-bottom.

## Layout & Typography
5. Use a **single-column layout**; avoid two-column sidebars, nested tables, and floating text boxes that scramble reading order on Workday, iCIMS, and Taleo.
6. Put Name, Email, Phone, Location, LinkedIn, and GitHub/Portfolio directly in the **document body**, never inside PDF/Word headers or footers.
7. Stick to standard, clean fonts (`Inter`, `Calibri`, `Arial`, `Helvetica`, `Georgia`, `Times New Roman`, or `Computer Modern`).
8. Avoid decorative icons, progress bars, star ratings, and skill-level charts — parsers ignore or garble them.
9. Use standard solid bullets (`•` or `-`) rather than custom Unicode symbols or emojis.

## Section Headings & Dates
10. Use standard, unmistakable headings: **`Experience`** (or **`Work Experience`**), **`Education`**, **`Skills`**, **`Projects`**, **`Certifications`**.
11. Format every date range consistently as **`MMM YYYY – MMM YYYY`** or **`MM/YYYY – Present`** (for example `Jan 2023 – Present`).
12. Place **Job Title**, **Company Name**, **Location**, and **Date Range** cleanly on adjacent header lines for each role.
13. Repeat the employer name clearly when listing internal promotions so parsers do not collapse two roles into one block.
14. List **Experience** above **Education** if you have full-time professional experience (prevents Lever and Workday from mapping your university into `Current Company`).

## Contact, Links & Keywords
15. Write full canonical URLs cleanly (`https://linkedin.com/in/handle`, `https://github.com/handle`) without hidden link shorteners.
16. Format phone numbers cleanly with country code separated (`+1 415 555 0199`, `+44 7700 900077`, `+971 50 123 4567`, `+91 98765 43210`).
17. Spell out domain acronyms alongside their abbreviation on first mention (for example `Site Reliability Engineering (SRE)`, `Financial Planning & Analysis (FP&A)`).
18. Mirror exact technical stack names, tools, certifications, and regulatory frameworks stated in the target job description where truthful to your experience.
19. Avoid keyword stuffing in white or tiny hidden text — modern ATS platforms render raw extracted text directly in recruiter search previews.
20. Quantify every top experience bullet using Google's XYZ formula: **`Accomplished [X] as measured by [Y], by doing [Z]`**.

## Portal Verification Before Submitting
21. On **Workday**, check `My Experience` parsed dates (`MM/YYYY`) and select searchable dropdown chips explicitly.
22. On **Lever**, upload your resume first and wait 3 seconds for auto-parse to finish before editing contact fields.
23. On **Oracle Recruiting Cloud**, expand every card showing **`Fields to fix: N`** and click each card's inline **Save**.
24. On **SuccessFactors**, expand every collapsible accordion section to catch hidden required fields (`*`).
25. Run a 10-second verification against your target JD using [Tivrin ATS JD Match](https://tivrin.com/tools/jd-match) and [Tivrin ATS Resume Score](https://tivrin.com/tools/resume-score).
