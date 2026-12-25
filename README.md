<p align="right"><strong>English</strong> | <a href="README.ar.md">العربية</a></p>

# Ruwaq Releases

Ruwaq is a self-hosted media library for movies, series, and anime. Run it on one computer, then watch from a browser or the Android app on other devices in your home.

**[Open the latest release](https://github.com/DeloNest/Ruwaq-releases/releases/latest)** to download the file for your device.

## Choosing a Download

| Device | File in the release | Purpose |
| --- | --- | --- |
| Windows PC hosting your library | `Ruwaq-Server-<version>-windows-x64-setup.exe` | Runs in the background; access from a browser on this or other devices. |
| Windows PC with a desktop window | `Ruwaq-Desktop-<version>-windows-x64-setup.exe` | Runs the server and interface in one application. |
| Linux server (Debian, Ubuntu) | `ruwaq-server-<version>-linux-amd64.deb` or `-linux-arm64.deb` | Installs a background service that starts with the system. |
| Linux server (Fedora, openSUSE) | `ruwaq-server-<version>-linux-x86_64.rpm` or `-linux-aarch64.rpm` | Same background service packaged as an RPM. |
| Any other Linux | One-line installer below | Installs the same service on any distribution with `systemd`. |
| Android phone or tablet | `Ruwaq-<version>-android.apk` | Client app; requires a Ruwaq server. The newest APK may be in an earlier release. |
| Android TV / Google TV | `Ruwaq-TV-<version>-android.apk` | TV client with remote control navigation; requires a Ruwaq server. |
| Docker host | `ghcr.io/delonest/ruwaq:latest` | Server container; configure persistent data and media volumes. |

**Server** hosts your library. **Desktop** (Windows) includes the server and opens its own window. `x64`, `x86_64`, and `amd64` refer to 64-bit Intel/AMD; `aarch64` and `arm64` refer to 64-bit ARM.

After setting up the server on one device, open `http://<server-address>:3000` from other devices on the same network.

## Linux One-Line Install

Works on Intel/AMD or ARM Linux distributions with `systemd`. Run the same command again to update:

```sh
curl -fsSL https://github.com/DeloNest/Ruwaq-releases/releases/latest/download/install.sh | sudo sh
```

Existing installations can update from **Settings -> Updates**. Each release includes `SHA256SUMS` for download verification.

## License

All rights reserved. See [LICENSE](LICENSE).
