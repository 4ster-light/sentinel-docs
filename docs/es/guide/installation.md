# Instalación

## Nix <Badge type="tip" text="Recomendado" />

Nix proporciona un entorno completamente reproducible — sin conflictos de versiones de Python, sin problemas de dependencias. Si tienes Nix, es el único método que necesitas.

```bash
# Prueba sin instalar nada
nix run github:4ster-light/sentinel -- --help

# Shell interactiva con sentinel disponible
nix shell github:4ster-light/sentinel -c bash

# Instalar en tu perfil Nix permanentemente
nix profile add github:4ster-light/sentinel

# Fijar a una versión específica (v0.2.0+)
nix run github:4ster-light/sentinel/0.2.1 -- --help
```

En NixOS, añade el flake a tu configuración del sistema.

## Python / uv

Requiere **Python 3.14+**. Se recomienda [uv](https://docs.astral.sh/uv) sobre pip.

```bash
# Última versión
uv tool install git+https://github.com/4ster-light/sentinel

# Versión específica
uv tool install git+https://github.com/4ster-light/sentinel@0.2.1
```

## pip

```bash
pip install git+https://github.com/4ster-light/sentinel
# o fijar versión
pip install git+https://github.com/4ster-light/sentinel@0.2.1
```

## Verificar la instalación

```bash
sentinel --help
sentinel --version
```

Deberías ver la ayuda de Sentinel con todos los comandos disponibles.
