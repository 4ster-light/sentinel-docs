# Contributing

Contributions are welcome. This project follows [Conventional Commits](https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13).

## Development setup

**Recommended: Nix**

```bash
nix develop
```

This gives you a fully reproducible shell with all dev tools available.

**Alternative: uv**

```bash
just sync
```

## Running checks

```bash
# Format code
just fmt

# Lint + type-check
just lint

# Run tests (requires ≥80% coverage)
just test

# All in one
just fmt lint test
```

## Project structure

```
src/
  sentinel/        # Main package
  sentinel_core/   # Shared domain logic (coverage measured here)
  sentinel_cli/    # CLI entrypoint (coverage measured here)
tests/             # pytest test suite
pyproject.toml     # Project config, tool settings
justfile           # Task runner
flake.nix          # Nix flake
```

## Before submitting a PR

```bash
just fmt lint test
```

All three must pass. PRs that drop coverage below 80% will not be merged.

## Code of Conduct

This project follows a [Code of Conduct](https://github.com/4ster-light/sentinel/blob/master/CODE_OF_CONDUCT.md). Please read it before contributing.

## Questions?

[Open an issue](https://github.com/4ster-light/sentinel/issues) on GitHub — no question is too small.
