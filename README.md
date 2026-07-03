# Tichi — Login Automation Suite (Cypress)

Automation coverage for the Login functionality of the Tichi web application,
built as part of the Katomaran Technologies QA assignment (Task 3 — Automation).

## Tech Stack
- **Framework:** Cypress 13.x
- **Language:** JavaScript
- **Reporter:** Mochawesome (HTML + JSON execution report)

## Project Structure
```
cypress-tichi/
├── cypress/
│   ├── e2e/
│   │   └── login.cy.js        # 15 automated test cases
│   ├── fixtures/
│   │   └── users.json         # Test data (valid/invalid credentials, payloads)
│   └── support/
├── cypress.config.js          # Base URL + reporter config
├── package.json
└── README.md
```

## Setup
```bash
npm install
```

## Running the tests

Headless (CI mode):
```bash
npm run cy:run
```

Headed (watch the browser execute):
```bash
npm run cy:run:headed
```

Interactive Cypress Test Runner:
```bash
npm run cy:open
```

## Generating the HTML Execution Report
```bash
npm run cy:run
npm run report:merge
npm run report:generate
```
The final report is generated at `cypress/reports/merged-report.html` — this is
the file to attach as the "Execution Report" deliverable.

## Test Coverage Summary

| ID | Scenario | Type |
|----|----------|------|
| TC-LGN-001 | Login page UI elements render correctly | Smoke |
| TC-LGN-002 | Valid login with registered credentials | Smoke / Positive |
| TC-LGN-003 | Invalid email format is rejected (maps to DEF_089) | Negative |
| TC-LGN-004 | Incorrect password is rejected | Negative |
| TC-LGN-005 | Blank email field validation | Negative |
| TC-LGN-006 | Blank password field validation | Negative |
| TC-LGN-007 | Both fields blank — submission blocked | Negative |
| TC-LGN-008 | Password is masked by default | Functional |
| TC-LGN-009 | Show/Hide password toggle works | Functional |
| TC-LGN-010 | Forgot Password navigation | Functional |
| TC-LGN-011 | Forgot Password sends reset link | Functional |
| TC-LGN-012 | Back button returns to login screen | Functional |
| TC-LGN-013 | SQL injection payload is safely rejected | Security |
| TC-LGN-014 | XSS payload does not execute | Security |
| TC-LGN-015 | "Continue with Google" option (conditional) | UI |

## Important Note on Selectors
The application's live DOM (actual `id` / `data-testid` / `name` attributes)
was not available at the time this suite was written — selectors are based on
visible placeholder text and labels captured from screenshots of the Login,
Forgot Password, and alternate sign-in screens.

**Before running this suite against the real site**, open DevTools on the
actual Login/Signup pages and replace the `cy.get('input[placeholder*="..." i]')`
selectors with stable attribute selectors (ideally `data-testid`, `id`, or
`name`) for reliable long-term automation. Placeholder-based selectors are
acceptable for a first pass but are considered fragile in production suites.

## Known Defect Reflected in This Suite
- **TC-LGN-003** is written to assert the *expected* (correct) behavior for
  invalid email format handling. Given the current defect (DEF_089 / DF-LGN-001
  — invalid email format is accepted instead of blocked), this test is
  **expected to FAIL** until the defect is fixed. This is intentional: a
  failing automated test here is the automated proof of the manually
  reported defect, and the test will automatically start passing once the
  fix is deployed and this suite is re-run.
