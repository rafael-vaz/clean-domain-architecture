# Clean Domain Architecture

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-0.30-6E9F18?logo=vitest&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-8.x-4B32C3?logo=eslint&logoColor=white)
![Neverthrow](https://img.shields.io/badge/Neverthrow-Result%20Pattern-111827)
![EventEmitter3](https://img.shields.io/badge/EventEmitter3-5.x-0EA5E9)
![DDD](https://img.shields.io/badge/Architecture-DDD%20%2B%20Clean-0F766E)

## 📌 About

This project is a TypeScript reference implementation for Domain-Driven Design (DDD) with a modular structure and clear separation of responsibilities between domain and application layers.

## 🎯 Goal

Provide a scalable foundation for software evolution, focused on:

- domain modeling
- decoupled use cases
- result-oriented error handling
- domain events across bounded contexts

## 🧱 Architecture

The project follows a modular approach inspired by DDD + Clean Architecture:

- modules/forum: questions and answers core context
- modules/notification: notification and subscriber context
- modules/shared: cross-module shared building blocks

Layer responsibilities:

- domain: entities, value objects, events, errors, contracts
- application: use case orchestration

Module-level test support:

- test-support: factories, in-memory repositories, and test utilities owned by each module

## 🗂️ Folder Structure (Summary)

```text
├── src/                                # Main source code
│   ├── modules/                        # Domain-driven modules
│   │   ├── forum/                      # Questions and answers context
│   │   │   ├── domain/                 # Entities, value objects, events, contracts
│   │   │   ├── application/            # Use cases and orchestration (services/ + use-cases/)
│   │   │   └── test-support/           # Factories and in-memory repositories
│   │   ├── notification/               # Notification and subscribers context
│   │   │   ├── domain/                 # Domain rules and contracts
│   │   │   ├── application/            # Use cases and subscribers (services/ + use-cases/ + subscribers/)
│   │   │   └── test-support/           # Test-only helpers for the module
│   │   └── shared/                     # Cross-module shared abstractions
│   │       ├── domain/                 # Base entities, events, errors, types
│   │       └── application/            # Result pattern abstraction
├── test/                               # Centralized test suite
│   └── modules/                        # Tests organized by module/context
│       ├── forum/                      # application/use-cases + domain/value-objects tests
│       ├── notification/               # application/use-cases + subscribers tests
│       └── shared/                     # shared domain/application tests
├── package.json                        # Scripts and dependencies
└── tsconfig.json                       # TypeScript configuration
```

## ⚙️ Setup and Run

### Requirements

- Node.js 18+
- npm 9+

### Commands

```bash
npm install
```

```bash
npm test
```

```bash
npx tsc --noEmit
```

```bash
npm run lint
```

## 🛠️ Tech Stack

- TypeScript
- Vitest
- ESLint
- Neverthrow
- EventEmitter3
- Day.js

## 📐 Conventions and Patterns

- lowercase folder naming
- module-per-domain-context organization
- repository contracts inside domain/repositories
- use case orchestration inside application/use-cases
- Result/Ok/Err strategy powered by Neverthrow in src/modules/shared/application/result.ts
- domain event dispatch powered by EventEmitter3 in src/modules/shared/domain/events/domain-events.ts
- tests centralized in test/modules
- test support owned by each module in src/modules/\*/test-support
