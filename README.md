# QA Automation Project (Playwright + TypeScript)

This repository showcases a realistic QA automation setup:
- Playwright tests across core flows: login, search, checkout, profile.
- Local Express mock server with HTML pages and minimal client logic.
- Shared utilities for auth, dates, data generation, and validation.
- Service layer wrapping HTTP calls.
- Tuned Playwright config and GitHub Actions CI.

Quickstart:
1) cp .env.example .env
2) npm install
3) npx playwright install --with-deps
4) npx playwright test

Notes:
- Tests run against http://localhost:3000 (auto-started via Playwright webServer).
- Mock UI exposes accessible selectors (labels, roles, data-test attributes).

- Added login flow and profile page.

- Added search page and API.

- Added checkout flow and order endpoint.

- CI: enabled JUnit and HTML reporters.

- Service client: typed wrapper for local API calls.

## Notes on BASE_URL

By default, tests target the local mock server at http://localhost:3000.
You can override BASE_URL via .env or environment variables. The Playwright `webServer` will
auto-start the Express app using `node server/mockServer.js`.
