# Contribuir

Las contribuciones son bienvenidas. Este proyecto sigue [Conventional Commits](https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13).

## Configuración de desarrollo

**Recomendado: Nix**

```bash
nix develop
```

Esto te da una shell completamente reproducible con todas las herramientas de desarrollo disponibles.

**Alternativa: uv**

```bash
just sync
```

## Ejecutar verificaciones

```bash
# Formatear código
just fmt

# Lint + comprobación de tipos
just lint

# Ejecutar tests (requiere ≥80% de cobertura)
just test

# Todo en uno
just fmt lint test
```

## Estructura del proyecto

```
src/
  sentinel/        # Paquete principal
  sentinel_core/   # Lógica de dominio compartida (cobertura medida aquí)
  sentinel_cli/    # Entrypoint CLI (cobertura medida aquí)
tests/             # Suite de tests con pytest
pyproject.toml     # Configuración del proyecto y herramientas
justfile           # Task runner
flake.nix          # Flake de Nix
```

## Antes de enviar un PR

```bash
just fmt lint test
```

Los tres deben pasar. Los PRs que bajen la cobertura por debajo del 80% no se fusionarán.

## Código de Conducta

Este proyecto sigue un [Código de Conducta](https://github.com/4ster-light/sentinel/blob/master/CODE_OF_CONDUCT.md). Por favor léelo antes de contribuir.

## ¿Preguntas?

[Abre un issue](https://github.com/4ster-light/sentinel/issues) en GitHub — ninguna pregunta es demasiado pequeña.
