# QA Automation Project — Playwright + TypeScript  
[![Playwright](https://img.shields.io/badge/Tested%20with-Playwright-45ba4b?logo=playwright)](https://playwright.dev)  
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178c6?logo=typescript)](https://www.typescriptlang.org/)  
[![CI](https://img.shields.io/github/actions/workflow/status/valentin/qa-automation-project/ci.yml?label=CI&logo=github)](../../actions)  
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)  

---

## 📜 About

This repository is more than just a set of automated tests — it’s a **multi‑year engineering narrative**.  
It demonstrates how a QA automation project can evolve naturally over time, from the first smoke tests to a mature CI/CD pipeline.

- **Playwright** for end‑to‑end scenarios (login, search, checkout, profile).
- **TypeScript** for strict typing and maintainability.
- **Express mock server** with minimal UI and accessible selectors.
- **Service layer** wrapping API calls.
- **Shared utilities** for authentication, dates, data generation, and validation.
- **CI** with GitHub Actions, JUnit, and HTML reports.

---

## 🗓 Project Timeline

| Year  | Milestones |
|-------|------------|
| **2021** | 🎯 Project kickoff. First smoke tests for the home page and login. Minimal mock server setup. |
| **2022** | 🔍 Added search page and `/search` API endpoint. Introduced dynamic test data. |
| **2023** | 🛒 Implemented checkout flow and order endpoint. Expanded profile page coverage. |
| **2024** | ⚙️ Introduced typed service layer. Added utilities for date handling and data generation. |
| **2025** | 🚀 CI/CD integration with GitHub Actions, JUnit, and HTML reports. Optimized Playwright configuration. |

---

## 🚀 Quickstart

```bash
cp .env.example .env
npm install
npx playwright install --with-deps
npx playwright test
