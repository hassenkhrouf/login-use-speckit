# Technical Research & Decisions: User Login

**Feature**: 001-user-login
**Date**: 2026-03-09

## Overview
Because the Technical Context in the `plan.md` was able to be definitively mapped to the `constitution.md` and feature `spec.md`, there were **no pending `[NEEDS CLARIFICATION]`** tags generated during the planning phase. 

The stack and UI approach is strictly dictated by the project's Core Principles:
- React Vite
- TypeScript
- TailwindCSS
- React Hook Form
- Zod
- Axios

## Architectural Decisions

### 1. Form State Management & Validation
- **Decision**: Use `react-hook-form` paired with `@hookform/resolvers/zod` and `zod`.
- **Rationale**: The constitution strictly mandates `React Hook Form` and `Zod`. This pairing provides performant, uncontrolled form validation (reducing unnecessary re-renders as mandated by NFR-002) and seamless schema-based error handling.
- **Alternatives considered**: Formik, Yup, or manual state. Rejected because the constitution mandates the adopted stack.

### 2. Session Persistence
- **Decision**: Store the JWT/Session Token securely and utilize Axios interceptors for authenticated requests.
- **Rationale**: Mandated by FR-009 (Session Persistence) and the constitution's request for Axios. Storing it allows the session to persist across page refreshes.
- **Alternatives considered**: React context only. Rejected because it would clear on page refresh, violating FR-009.

### 3. Responsive Application Styling
- **Decision**: Mobile-first approach using `TailwindCSS` utility classes.
- **Rationale**: Mandated by NFR-001 and the constitution stack.
- **Alternatives considered**: Raw CSS/SCSS. Rejected due to the constitution.

### 4. Code Organization
- **Decision**: Full logic encapsulation within `src/features/user-login/`.
- **Rationale**: Strict adherence to the Feature-Based Architecture defined in the constitution.
- **Alternatives considered**: Global `/components`, `/services` folders. Rejected as it violates the Feature-Based principle.
