# Quickstart: User Login Feature

**Feature**: 001-user-login
**Date**: 2026-03-09

## Prerequisites
- The top-level React Vite framework must be configured and running.
- TailwindCSS and Zod must be present in the project `package.json`.

## Local Development
1. Ensure you have installed the new dependencies required by this feature:
   ```bash
   npm install react-hook-form @hookform/resolvers zod axios
   ```
   *(Run this command in the project root if these packages are not already present).*

2. Use the application:
   - Run the development server: `npm run dev`
   - Navigate to the designated `/login` route (typically handled by a top-level router like `react-router-dom` incorporating `LoginForm.tsx`).
   - Test login with predefined valid/invalid mock credentials.

## Integration
- The `LoginForm.tsx` component exported from `src/features/user-login/components/` is a drop-in UI element.
- The authentication application state (like `useLogin.ts` token management) acts as the bridge connecting login submission to subsequent protected application features.
