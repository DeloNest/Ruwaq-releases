# Ruwaq downloads

Ruwaq is a self-hosted media library for movies, series, and anime. Run it on one computer, then watch from a browser or the Android app on other devices in your home.

**[Open the latest release](https://github.com/DeloNest/Ruwaq-releases/releases/latest)** to download the file for your device.

## Which file should I choose?

| Device | File in the release | What it does |
| --- | --- | --- |
| Windows PC hosting your library | `Ruwaq-Server-<version>-windows-x64-setup.exe` | Runs in the background; use a browser on this or other devices. |
| Windows PC with a desktop window | `Ruwaq-Desktop-<version>-windows-x64-setup.exe` | Runs the server and interface in one app. |
| Linux server (Debian, Ubuntu…) | `ruwaq-server-<version>-linux-amd64.deb` or `-linux-arm64.deb` | Installs a service that starts with the computer. |
| Linux server (Fedora, openSUSE…) | `ruwaq-server-<version>-linux-x86_64.rpm` or `-linux-aarch64.rpm` | Same, as an rpm package. |
| Any other Linux | the one-line install below | Same service, for any distribution with systemd. |
| Android phone or tablet | `Ruwaq-<version>-android.apk` | Client app; needs a Ruwaq server. The latest APK may be in an earlier release. |
| Android TV / Google TV | `Ruwaq-TV-<version>-android.apk` | TV client with remote control navigation; needs a Ruwaq server. |
| Docker host | `ghcr.io/delonest/ruwaq:latest` | Server container; configure persistent data and media volumes. |

**Server** hosts your library. **Desktop** (Windows) includes the server and opens its own window. `x64`, `x86_64`, and `amd64` all mean 64-bit Intel/AMD; `aarch64` means ARM64.

Set up the server on one device, then open `http://<server-address>:3000` from other devices on the same network.

One-line install on any Linux (Intel/AMD or ARM, needs systemd); run it again to update:

```sh
curl -fsSL https://github.com/DeloNest/Ruwaq-releases/releases/latest/download/install.sh | sudo sh
```

The installed app can update from **Settings → Updates**. Each release includes `SHA256SUMS` for verifying downloads.
