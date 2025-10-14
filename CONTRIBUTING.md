# 🤝 Contributing to AgentFlowHub

First off, thanks for taking the time to contribute! 🎉

The following is a set of guidelines for contributing to AgentFlowHub. These are mostly guidelines, not rules. Use your best judgment, and feel free to propose changes to this document in a pull request.

## 📄 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## 🚀 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed and what behavior you expected**
- **Include screenshots if applicable**

### ✨ Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **Include mockups or examples if applicable**

### 💻 Pull Requests

Pull requests are the best way to propose changes to the codebase:

1. Fork the repository
2. Create a feature branch from `develop`
3. Make your changes
4. Add or update tests as needed
5. Ensure the test suite passes
6. Submit a pull request

## 🔧 Development Setup

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Setup Instructions

```bash
# Clone the repository
git clone https://github.com/Gzeu/AgentFlowHub.git
cd AgentFlowHub

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start services with Docker
docker-compose up -d postgres redis

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # ESLint check
npm run lint:fix     # Fix ESLint issues
npm run format       # Format with Prettier
npm run type-check   # TypeScript check

# Testing
npm run test         # Unit tests
npm run test:watch   # Watch mode
npm run test:e2e     # End-to-end tests
npm run test:coverage # Coverage report

# Database
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database
npm run db:reset     # Reset database
npm run db:studio    # Prisma Studio
```

## 🔄 Pull Request Process

1. **Create a Feature Branch**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**
   - Follow the coding standards
   - Write or update tests
   - Update documentation if needed

3. **Test Your Changes**
   ```bash
   npm run test
   npm run test:e2e
   npm run lint
   npm run type-check
   ```

4. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **PR Requirements**
   - Fill out the pull request template
   - Ensure all checks pass
   - Request review from maintainers
   - Address review feedback

## 📋 Coding Standards

### TypeScript
- Use TypeScript for all new code
- Enable strict mode
- Define proper interfaces and types
- Use meaningful variable names

### React/Next.js
- Use functional components with hooks
- Follow React best practices
- Use Next.js App Router
- Implement proper error boundaries

### Styling
- Use Tailwind CSS for styling
- Follow mobile-first approach
- Use semantic HTML elements
- Ensure accessibility compliance

### Testing
- Write unit tests for utility functions
- Add integration tests for API routes
- Include E2E tests for critical user flows
- Aim for >80% code coverage

## 📄 Commit Guidelines

We use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Build/config changes
- `perf`: Performance improvements

### Examples
```bash
feat(workflow): add drag and drop functionality
fix(api): resolve authentication bug
docs(readme): update installation instructions
test(agents): add unit tests for agent orchestration
```

## 🎯 Project Structure

```
src/
├── app/                 # Next.js App Router
├── components/          # React components
│   ├── ui/              # Reusable UI components
│   ├── workflow/        # Workflow-specific components
│   └── agents/          # Agent-related components
├── lib/                 # Core utilities and libraries
│   ├── ai/              # AI integrations
│   ├── workflows/       # Workflow engine
│   └── agents/          # Agent orchestration
├── server/              # tRPC API routes
└── types/               # TypeScript type definitions
```

## 🔍 Code Review Guidelines

### For Authors
- Keep PRs focused and small
- Write descriptive commit messages
- Add tests for new functionality
- Update documentation as needed
- Respond to feedback promptly

### For Reviewers
- Be constructive and respectful
- Focus on code quality and best practices
- Test the changes locally if needed
- Approve when ready or request specific changes
- Provide learning opportunities

## 🎆 Recognition

All contributors will be recognized in our:
- README contributors section
- Release notes
- Hall of Fame page (coming soon)

## 📧 Questions?

If you have questions about contributing, feel free to:
- Open a discussion on GitHub
- Reach out via email: pricopgeorge@gmail.com
- Connect on LinkedIn: [George Pricop](https://linkedin.com/in/george-pricop)

Thanks for contributing! 🚀

---

**Happy coding!** 🤖✨