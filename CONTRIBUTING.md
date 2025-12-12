# Contributing to @cursor/utility-library

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Making Changes](#making-changes)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)
- [Submitting Changes](#submitting-changes)
- [Release Process](#release-process)

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Accept responsibility for mistakes and learn from them

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher (or yarn/pnpm)
- Git

### Development Setup

1. **Fork the repository**

   Click the "Fork" button on GitHub to create your own copy.

2. **Clone your fork**

   ```bash
   git clone https://github.com/YOUR_USERNAME/utility-library.git
   cd utility-library
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Create a branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Start development**

   ```bash
   npm run dev
   ```

## Project Structure

```
utility-library/
├── src/
│   ├── api/           # API client and hooks
│   │   ├── client.ts  # HTTP client implementation
│   │   ├── hooks.ts   # React hooks for data fetching
│   │   └── index.ts   # Module exports
│   ├── components/    # React components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Card.tsx
│   │   └── index.ts
│   ├── utils/         # Utility functions
│   │   ├── string.ts  # String utilities
│   │   ├── array.ts   # Array utilities
│   │   ├── object.ts  # Object utilities
│   │   ├── date.ts    # Date utilities
│   │   └── index.ts
│   ├── types/         # TypeScript type definitions
│   │   └── index.ts
│   └── index.ts       # Main entry point
├── tests/             # Test files
├── docs/              # Documentation
├── package.json
├── tsconfig.json
└── README.md
```

## Making Changes

### Adding a New Utility Function

1. **Choose the appropriate file** in `src/utils/` based on the function category
2. **Write the function** with comprehensive JSDoc documentation
3. **Export the function** from the module's `index.ts`
4. **Add tests** in the corresponding test file
5. **Update documentation** if needed

Example:

```typescript
/**
 * Reverses the words in a string.
 * 
 * @param {string} str - The input string
 * @returns {string} The string with reversed word order
 * 
 * @example
 * ```typescript
 * reverseWords('hello world');  // 'world hello'
 * reverseWords('one two three'); // 'three two one'
 * ```
 * 
 * @since 1.1.0
 * @category String
 * @public
 */
export function reverseWords(str: string): string {
  return str.split(' ').reverse().join(' ');
}
```

### Adding a New Component

1. **Create the component file** in `src/components/`
2. **Define TypeScript interfaces** for all props
3. **Write comprehensive JSDoc** with examples
4. **Export from** `src/components/index.ts`
5. **Add unit tests**
6. **Document in README** with usage examples

### Adding a New Hook

1. **Add to** `src/api/hooks.ts`
2. **Define TypeScript types** for state and options
3. **Document with JSDoc** including usage examples
4. **Export from** `src/api/index.ts`
5. **Add tests**

## Coding Standards

### TypeScript

- Use strict TypeScript (`strict: true`)
- Define explicit return types for all functions
- Use interfaces for object shapes
- Avoid `any` - use `unknown` if type is truly unknown
- Use generics for reusable type-safe functions

### JSDoc Documentation

Every public API must have JSDoc documentation:

```typescript
/**
 * Brief description of what the function does.
 * 
 * @template T - Generic type parameter description
 * @param {ParamType} paramName - Parameter description
 * @returns {ReturnType} Description of return value
 * 
 * @throws {ErrorType} When this error is thrown
 * 
 * @example
 * ```typescript
 * // Example code
 * const result = myFunction('input');
 * ```
 * 
 * @since 1.0.0
 * @category Category
 * @public
 */
```

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Use trailing commas in multiline structures
- Maximum line length: 100 characters
- Use meaningful variable names
- Prefer `const` over `let`

### Naming Conventions

- **Functions**: camelCase (`formatDate`, `deepClone`)
- **Components**: PascalCase (`Button`, `Modal`)
- **Types/Interfaces**: PascalCase (`ButtonProps`, `ApiResponse`)
- **Constants**: SCREAMING_SNAKE_CASE (`MAX_RETRIES`)
- **Files**: camelCase for utilities, PascalCase for components

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Place tests in `tests/` directory
- Mirror the `src/` structure
- Test file naming: `{filename}.test.ts`
- Aim for 80%+ code coverage

Example test:

```typescript
import { capitalize, camelCase } from '../src/utils/string';

describe('String Utilities', () => {
  describe('capitalize', () => {
    it('should capitalize the first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    it('should handle empty strings', () => {
      expect(capitalize('')).toBe('');
    });

    it('should handle already capitalized strings', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });
  });

  describe('camelCase', () => {
    it('should convert space-separated words', () => {
      expect(camelCase('hello world')).toBe('helloWorld');
    });

    it('should convert kebab-case', () => {
      expect(camelCase('hello-world')).toBe('helloWorld');
    });
  });
});
```

## Documentation

### When to Update Documentation

- Adding new public APIs
- Changing function signatures
- Adding new examples
- Fixing documentation errors
- Adding deprecation notices

### Documentation Checklist

- [ ] JSDoc comments on all public APIs
- [ ] README updated with new features
- [ ] Examples are accurate and runnable
- [ ] API tables have correct types and defaults
- [ ] CHANGELOG updated

## Submitting Changes

### Pull Request Process

1. **Ensure your code passes all checks**

   ```bash
   npm run lint
   npm test
   npm run build
   ```

2. **Write a clear PR description**

   - What does this change do?
   - Why is it needed?
   - How was it tested?

3. **Link related issues**

   Use keywords like "Fixes #123" or "Closes #456"

4. **Request reviews**

   Tag relevant maintainers for review

### PR Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How was this tested?

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

Examples:
```
feat(utils): add reverseWords function
fix(Modal): prevent scroll lock on iOS
docs(README): add useQuery examples
```

## Release Process

Releases are managed by maintainers following semantic versioning:

- **Major** (1.0.0 → 2.0.0): Breaking changes
- **Minor** (1.0.0 → 1.1.0): New features, backward compatible
- **Patch** (1.0.0 → 1.0.1): Bug fixes, backward compatible

### Deprecation Policy

- Deprecated APIs are marked with `@deprecated` JSDoc tag
- Deprecated APIs remain for at least 2 minor versions
- Console warnings are added for deprecated usage

---

## Questions?

- Open a [Discussion](https://github.com/cursor/utility-library/discussions)
- File an [Issue](https://github.com/cursor/utility-library/issues)
- Email: support@cursor.com

Thank you for contributing! 🎉
