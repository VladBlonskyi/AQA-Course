# Playwright Automation Practice

This repository contains my automation testing practice while completing a Playwright course on Udemy.

The project is built with JavaScript and Playwright and is used to improve my skills in UI test automation, code quality, and automation workflow practices.

## Tech Stack

- JavaScript
- Node.js
- Playwright
- ESLint
- Prettier
- Husky
- Git

## Project Structure

```text
.
├── tests/
├── .husky/
│   └── pre-commit
├── playwright.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## Test Application

The automated tests are written for the following demo application:

https://aqa-app.vercel.app/login

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

## Run Tests

Run all tests:

```bash
npm test
```

Run tests in UI mode:

```bash
npm run test:ui
```

Run tests in headed mode:

```bash
npm run test:headed
```

## Code Quality

Run ESLint:

```bash
npm run lint
```

Automatically fix ESLint issues:

```bash
npm run lint:fix
```

Check code formatting with Prettier:

```bash
npm run format:check
```

Format the project with Prettier:

```bash
npm run format
```

## Pre-commit Hooks

This project uses Husky to run automated code quality checks before each commit.

The `pre-commit` hook runs:

```bash
npm run lint
npm run format:check
```

A commit is blocked if either ESLint or Prettier checks fail.

This helps maintain consistent code quality and formatting throughout the project.

## Purpose

The purpose of this repository is to:

- practice Playwright automation
- improve JavaScript skills
- learn test automation best practices
- apply ESLint and Prettier for code quality
- learn Git hooks and pre-commit automation with Husky
- build a portfolio for QA Automation
