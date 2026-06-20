# Scripts de Inicio

Genera archivos de servicio para ejecutar procesos gestionados por Sentinel al arrancar el sistema.

## systemd

```bash
sentinel startup systemd --name web --cwd /srv/web --restart python app.py
```

Guarda la salida en `/etc/systemd/system/sentinel-web.service`, luego habilita:

```bash
sudo systemctl daemon-reload
sudo systemctl enable sentinel-web
sudo systemctl start sentinel-web
```

::: info Próximamente
El soporte para `init.d` y servicios de Windows está planificado para **v0.2.4**.
:::
