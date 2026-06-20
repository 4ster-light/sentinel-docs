# Installation

## Nix <Badge type="tip" text="Recommended" />

Nix provides a fully reproducible environment — no Python version conflicts, no dependency drift. If you have Nix, this is the only method you need.

```bash
# Try without installing anything
nix run github:4ster-light/sentinel -- --help

# Interactive shell with sentinel available
nix shell github:4ster-light/sentinel -c bash

# Install to your Nix profile permanently
nix profile add github:4ster-light/sentinel

# Pin to a specific version (v0.2.0+)
nix run github:4ster-light/sentinel/0.2.1 -- --help
```

On NixOS, add the flake to your system configuration.

## Python / uv

Requires **Python 3.14+**. Using [uv](https://docs.astral.sh/uv) is recommended over pip.

```bash
# Latest version
uv tool install git+https://github.com/4ster-light/sentinel

# Specific version
uv tool install git+https://github.com/4ster-light/sentinel@0.2.1
```

## pip

```bash
pip install git+https://github.com/4ster-light/sentinel
# or pin to a version
pip install git+https://github.com/4ster-light/sentinel@0.2.1
```

## Verify

```bash
sentinel --help
sentinel --version
```

You should see the Sentinel help output listing all available commands.
