# Startup Scripts

Generate service files to run Sentinel-managed processes on system boot.

## systemd

```bash
sentinel startup systemd --name web --cwd /srv/web --restart python app.py
```

Output:

```ini
[Unit]
Description=Sentinel process: web
After=network.target

[Service]
Type=simple
WorkingDirectory=/srv/web
ExecStart=/usr/bin/env python app.py
Restart=always

[Install]
WantedBy=multi-user.target
```

Save to `/etc/systemd/system/sentinel-web.service`, then enable:

```bash
sudo systemctl daemon-reload
sudo systemctl enable sentinel-web
sudo systemctl start sentinel-web
```

::: info Coming soon
Support for `init.d` and Windows services is planned for **v0.2.4**.
:::
