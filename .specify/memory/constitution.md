<!-- Sync Impact Report
Version Change: [CONSTITUTION_VERSION] -> 1.0.0
Modified Principles:
  - Replaced template principles with: Architecture (Feature-based), Technology Stack, Code Standards, UI Rules, Performance
Templates Updated:
  - .specify/templates/plan-template.md (✅ updated)
  - .specify/templates/spec-template.md (✅ updated)
  - .specify/templates/tasks-template.md (✅ updated)
-->

# SpecKit Project Constitution

## Core Principles

### I. Feature-Based Architecture
The project MUST follow a "feature-based architecture", organizing code by feature instead of by technical layer.
- Structure MUST follow: `src/app/`, `src/features/`, `src/shared/`.
- Each feature MUST contain its own `components/`, `hooks/`, `services/`, `validation/`, and `types/` directories.
- Features MUST be independent and NOT directly import from other individual features. Shared logic MUST reside in `src/shared/`.

### II. Code Standards
All code MUST use TypeScript.
- Components MUST be small and reusable.
- Business logic MUST NOT be inside UI components.
- API calls MUST be encapsulated inside service files.
- Validation MUST be separated from components.

### III. UI Rules & Forms
All forms MUST:
- Show validation errors clearly.
- Include explicit loading states.
- Disable submission during ongoing requests.
The UI MUST be responsive for both mobile and desktop.

### IV. Performance
- Developers MUST actively avoid unnecessary component re-renders.
- Developers MUST use lazy loading for heavy components.

## Technical Constraints

### Technology Stack
- **Framework**: React Vite
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Forms**: React Hook Form
- **Validation**: Zod
- **API Communication**: Axios

## Governance

Amendments to this constitution require a version bump and corresponding updates to dependent templates. All generated plans and features MUST comply with these architectural and UI rules.

**Version**: 1.0.0 | **Ratified**: 2026-03-09 | **Last Amended**: 2026-03-09
