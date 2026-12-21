<div align="center">
    <img src="img/icons/logo.svg" alt="Nether Republic Transport logo" width="256" height="256">
    <h1>Nether Republic Transport</h1>
</div>

## Screenshots

<img src="img/screenshots/home-page.png" alt="Nether Republic Transport home page">

## Requirements
- Git
- Node.js
- npm
- Linux with systemd (only required for production)

## Development

```bash
git clone https://github.com/dqnx19/nrt.git # clone git repository
cd nrt # set directory
npm install # install npm dependencies
node server.js # start server
```

Open the following URL in your browser:
http://localhost:3000

## Production

```bash
curl -fSL http://nrt.nether.click/nrt.service -o nrt.service # download systemd service
sudo mv nrt.service /etc/systemd/system/nrt.service # copy service to systemd directory
sudo systemctl daemon-reload # reload systemd
sudo systemctl enable --now nrt.service # enable service
sudo journalctl -u nrt.service -n 50 --no-pager ## view latest logs
```