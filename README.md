# Task Board

**A small TypeScript task board with schema-validated tasks and a React card component.**

![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat-square)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)

---

## Overview

A TypeScript ES-module project that reads tasks from JSON, validates them with Zod, formats them and prints them with colour.

## Features

- **Zod validation** of task data.
- **Date formatting** with date-fns.
- **Coloured terminal output** with chalk.
- **`TaskCard`** React component.
- **`@/` path alias** for `src/` imports.

## Tech stack

| Layer | Technology |
|---|---|
| Language | TypeScript 5, ES modules |
| Validation | Zod |
| Dates | date-fns |
| Output | chalk |
| UI | React |
| Tooling | tsc, tsx |

## Getting started

### Prerequisites

- Node.js 20+

### Installation

```bash
git clone https://github.com/ArrowBytes/task-board.git
cd task-board
npm install
npm run dev
```

Place a `tasks.json` in the project root (an array of `{ "title", "due" }`).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | run `src/index.ts` with tsx |
| `npm run build` | compile with tsc |

## Project structure

```
src/index.ts                  entry point
src/utils/format.ts           task formatting
src/components/TaskCard.tsx   React card component
vendor/shared-config/         local shared config
tsconfig.json                 compiler options and path alias
```

---

<sub>Built by <a href="https://github.com/ArrowBytes">Pramath Ram</a> · <a href="https://linkedin.com/in/pramathram">LinkedIn</a> · <a href="mailto:rampramath@gmail.com">Email</a></sub>
