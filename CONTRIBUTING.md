# Contributing to SysMan

Thank you for your interest in contributing to SysMan! We welcome contributions from the community.

## Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/SysMan.git
   cd SysMan
   ```

2. **Run Setup Script**
   ```bash
   ./scripts/setup.sh
   ```

3. **Start Development Environment**
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

## Development Workflow

### Frontend

```bash
cd frontend
npm install
npm run dev
```

- Run tests: `npm test`
- Run linting: `npm run lint`
- Format code: `npm run format`

### Backend

```bash
cd backend
pip install -r requirements.txt
python -m app.main
```

- Run tests: `pytest`
- Run linting: `flake8 app/`
- Format code: `black app/`

## Code Style

- **Frontend**: Use Prettier and ESLint
- **Backend**: Use Black and isort
- Follow existing code patterns
- Write meaningful commit messages
- Add tests for new features

## Pull Request Process

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make your changes and add tests
3. Run tests and linting
4. Commit with descriptive messages
5. Push to your fork
6. Open a Pull Request

## Commit Message Format

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Maintenance

## Reporting Issues

- Use GitHub Issues
- Provide detailed description
- Include steps to reproduce
- Add screenshots if applicable

## Code of Conduct

Be respectful and constructive in all interactions.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
