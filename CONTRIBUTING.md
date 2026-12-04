# Contributing to the ATS Form Field Guide

Contributions documenting verified ATS portal behavior, date formats, field schemas, Shadow DOM / iframe structures, and candidate resume-parsing tips are welcome.

## Guidelines
1. Keep platform guides grounded in publicly observable DOM/form behavior and candidate-facing workflows.
2. Update `data/ats-matrix.json` and `data/ats-matrix.csv` whenever adding or modifying a platform entry.
3. Run `node scripts/validate.mjs` before opening a pull request to verify matrix parity, internal Markdown links, copy hygiene, and live tool URLs.
