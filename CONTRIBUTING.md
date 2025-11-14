# Contributing to HealthLink AI

Thank you for your interest in contributing to HealthLink AI! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/HealthLink-AI/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, Node version, etc.)

### Suggesting Features

1. Check existing feature requests
2. Create a new issue with the `enhancement` label
3. Describe the feature and its benefits
4. Provide use cases and examples

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Write clear commit messages
   - Add tests if applicable
   - Update documentation

4. **Test your changes**
   ```bash
   npm test
   npm run lint
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Provide a clear description
   - Reference related issues
   - Include screenshots for UI changes

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write comments for complex logic
- Keep functions small and focused

### Commit Messages

Follow the conventional commits format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(appointments): add appointment cancellation feature
fix(auth): resolve JWT token expiration issue
docs(readme): update installation instructions
```

### Testing

- Write unit tests for new features
- Ensure all tests pass before submitting PR
- Aim for good test coverage

### Documentation

- Update README.md if needed
- Add JSDoc comments for functions
- Update API documentation for new endpoints
- Include examples in documentation

## Project Structure

```
HealthLink-AI/
├── web/              # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── store/
│   └── package.json
├── backend/          # Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── middleware/
│   └── prisma/
├── mobile/           # React Native app
└── shared/           # Shared code
```

## Development Workflow

1. **Set up development environment**
   ```bash
   npm install
   cp .env.example .env
   # Configure .env
   ```

2. **Create database**
   ```bash
   cd backend
   npx prisma migrate dev
   npm run seed
   ```

3. **Start development servers**
   ```bash
   npm run dev
   ```

4. **Make changes and test**

5. **Submit pull request**

## Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged
4. Your contribution will be credited

## Areas for Contribution

We welcome contributions in:

- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🎨 UI/UX enhancements
- ✅ Test coverage
- 🌐 Internationalization
- ♿ Accessibility improvements
- 🔒 Security enhancements

## Questions?

- Open a [Discussion](https://github.com/yourusername/HealthLink-AI/discussions)
- Contact maintainers via email

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to HealthLink AI! 💙
