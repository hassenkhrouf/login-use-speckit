---
description: "Task list for User Login feature implementation"
---

# Tasks: User Login

**Input**: Design documents from `/specs/001-user-login/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/, research.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Feature-Based**: `src/app/`, `src/features/[feature-name]/`, `src/shared/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Initialize feature structure for `001-user-login` in `src/features/user-login/`
- [X] T002 [P] Install required dependencies: `npm install react-hook-form @hookform/resolvers zod axios`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [X] T003 Setup core Axios instance equipped with interceptor placeholders in `src/shared/api/axios.ts` or `src/features/user-login/services/authService.ts`
- [X] T004 Define `UserCredentials`, `AuthResponse`, and `SessionState` interfaces in `src/features/user-login/types/index.ts`
- [X] T005 [P] Create Zod validation schema `loginSchema` encapsulating required email and minimum 8-char password logic in `src/features/user-login/validation/loginSchema.ts`

**Checkpoint**: Foundation ready - base models and schemas are available

---

## Phase 3: User Story 1 - Core Authentication (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to enter my email and password to log securely into the application.

**Independent Test**: Can be fully tested by entering valid credentials and verifying successful redirection and session initiation.

### Implementation for User Story 1

- [X] T006 [P] [US1] Build accessible base UI `Input` and `Button` components in `src/shared/ui/Button.tsx` and `src/shared/ui/Input.tsx`
- [X] T007 [P] [US1] Implement API call wrapper `loginUser` targeting `POST /api/auth/login` in `src/features/user-login/services/authService.ts`
- [X] T008 [US1] Create core `useLogin` custom hook managing the submit request and token payload in `src/features/user-login/hooks/useLogin.ts` (depends on T007)
- [X] T009 [US1] Implement `PasswordInput.tsx` with show/hide toggle (FR-010) in `src/features/user-login/components/PasswordInput.tsx`
- [X] T010 [US1] Implement `LoginForm.tsx` UI rendering the email/password fields, "Forgot password" link, and submit button in `src/features/user-login/components/LoginForm.tsx`

**Checkpoint**: At this point, User Story 1 is functional enough to dispatch basic login requests (unvalidated and unhandled errors).

---

## Phase 4: User Story 2 - Validation & Error Feedback (Priority: P1)

**Goal**: As a user, I want to see clear validation messages and error feedback, so that I know when my input is invalid or login fails.

**Independent Test**: Can be tested by submitting empty forms, invalid emails, short passwords, or incorrect credentials.

### Implementation for User Story 2

- [X] T011 [P] [US2] Integrate `react-hook-form` and `@hookform/resolvers/zod` referencing `loginSchema` into `src/features/user-login/components/LoginForm.tsx`
- [X] T012 [US2] Update `useForm` settings to trigger validation on `onChange` ("blur" simulation) and "submit" events in `src/features/user-login/components/LoginForm.tsx`
- [X] T013 [US2] Attach inline UI field validation errors (e.g., "required", "invalid email form") under input boxes in `src/features/user-login/components/LoginForm.tsx`
- [X] T014 [US2] Update `useLogin.ts` error handling pipeline to surface explicit API rejection strings to the UI in `src/features/user-login/hooks/useLogin.ts`
- [X] T015 [US2] Render the generic "login failed" alert derived from the hook inside `src/features/user-login/components/LoginForm.tsx`
- [X] T016 [US2] Disable the `LoginForm` submit button and invoke a loading UI state natively while the authentication request resolves in `src/features/user-login/components/LoginForm.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 combined provide a secure, validated, UX-complete authentication cycle.

---

## Phase 5: User Story 3 - Session Persistence (Priority: P2)

**Goal**: As a user, I want my session to persist after refreshing the page, so that I don't need to log in repeatedly.

**Independent Test**: Can be tested by logging in, closing the tab, and immediately reopening it to ensure the user is still authenticated.

### Implementation for User Story 3

- [X] T017 [P] [US3] Implement browser storage (localStorage/sessionStorage) getter/setter logic for the JWT inside `src/features/user-login/services/authService.ts`
- [X] T018 [US3] Update Axios interceptor logic to automatically attach the persistent storage token to `Authorization` headers on subsequent outbound network requests in `src/shared/api/axios.ts`
- [X] T019 [US3] Extract a top-level `useSession` or similar authentication context restoration logic validating token presence on initial application load in `src/features/user-login/hooks/useSession.ts`

**Checkpoint**: All user stories should now be independently functional including full session memory.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T020 [P] Implement responsive TailwindCSS constraints ensuring the `LoginForm` scales gracefully down to 320px screens in `src/features/user-login/components/LoginForm.tsx`
- [X] T021 Inject the `LoginForm.tsx` into the live application router layer under the `/login` path targeting `src/app/routes/` or equivalent top-level router.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User Story 1 (P1) proceeds sequentially first.
  - User Story 2 (P1) augments User Story 1.
  - User Story 3 (P2) can be implemented completely independently from rendering constraints but depends on the API hooks.

### Parallel Opportunities

```bash
# Combine dependency installation and validation schema logic:
Task: "Install required dependencies: react-hook-form @hookform/resolvers zod axios"
Task: "Create Zod validation schema `loginSchema` in src/features/user-login/validation/loginSchema.ts"

# Bootstrap shared utilities and schema concurrently:
Task: "Build accessible base UI Button and Input components in src/shared/ui/"
Task: "Define UserCredentials, AuthResponse, and SessionState interfaces in src/features/user-login/types/index.ts"
```

## Implementation Strategy

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready (Zod, Types, Axios instance)
2. Add User Story 1 → Form renders and hits API (MVP!)
3. Add User Story 2 → Form validates and disables correctly
4. Add User Story 3 → Authentication persists across refreshes
5. UI Polish → Make sure mobile display is robust

