# InternMatch Testing Guide

## Running Tests

\`\`\`bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- app/student/profile.test.tsx
\`\`\`

## Test Structure

Tests are organized in `__tests__` directories parallel to the code they test:

\`\`\`
app/
  student/
  __tests__/
    student.test.tsx
lib/
  matching/
  __tests__/
    engine.test.ts
\`\`\`

## Testing Best Practices

### 1. Unit Tests
- Test individual functions and components in isolation
- Located in `lib/__tests__` and `components/__tests__`
- Example: `calculateMatchScore()` function tests

### 2. Component Tests
- Test React components with React Testing Library
- Focus on user interactions and rendered output
- Example: `InternshipCard` component tests

### 3. Integration Tests
- Test multiple components working together
- Mock API responses using MSW (Mock Service Worker)
- Example: Full application flow tests

### 4. API Tests
- Test Route Handlers
- Mock database with test data
- Example: `/api/messages` endpoint tests

## Using Test Data

Test data is seeded with the `002_seed_test_data.sql` script:

\`\`\`bash
# Connect to Supabase and run the seed script
psql postgresql://user:password@host/db < scripts/002_seed_test_data.sql
\`\`\`

Test accounts:
- Students: alex.chen@university.edu, sarah.kumar@university.edu, etc.
- Companies: hr@techcorp.com, recruitment@fintech.com, etc.
- Password: TempPassword123!

## Mocking Supabase

\`\`\`typescript
jest.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    from: jest.fn().mockReturnValue({
      select: jest.fn().mockReturnValue({
        eq: jest.fn().mockResolvedValue({
          data: mockData,
          error: null,
        }),
      }),
    }),
  }),
}))
\`\`\`

## CI/CD Integration

Tests run automatically on:
- Push to main branch
- Pull requests
- Deployment builds

See `.github/workflows/test.yml` for CI configuration.

## Coverage Goals

- Statements: 70%+
- Branches: 65%+
- Functions: 70%+
- Lines: 70%+

Run `npm test -- --coverage` to check current coverage.
