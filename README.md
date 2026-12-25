# Clock5LGTV (LG webOS OLED Clock)

<p>
  <strong>🇬🇧 English</strong> &nbsp;|&nbsp;
  <a href="README.de.md">🇩🇪 Deutsch</a> &nbsp;|&nbsp;
  <a href="README.pl.md">🇵🇱 Polski</a>
</p>

**Full-screen, OLED-safe desk & living-room clock for LG webOS Smart TVs — built with pure HTML5, CSS3, and vanilla JavaScript, featuring an Eco Stealth Block Mode (5 s on / 55 s off per minute), dynamic OLED Pixel Shift, 5 color themes, a built-in multi-language calendar (`EN | DE | PL`) with all 16 German Bundesländer, automatic location detection with manual override menu, Magic Remote control, and a triple-layer anti-screensaver engine.**

![Clock5LGTV — Continuous Mode Cyan (LG OLED55C12LA)](docs/01-continuous-cyan.png)

---

## ✨ Key Features

- **Two OLED-Safe Display Modes:**
  - **`BLOCK` (Eco Stealth, default)** — keeps the OLED panel pitch black for 55 seconds of every minute and softly fades in a monumental (`22vw`) clock at ultra-low `0.38` opacity for the first 5 seconds (`:00–:04`) with **no glow / no text shadow**. Any remote press wakes the clock immediately for 6 seconds.
  - **`CONTINUOUS`** — displays hours, minutes, seconds, weekday, date, and rotating status cycle continuously on a true-black (`#000000`) background with subtle micro Pixel Shift.
- **Dynamic OLED Pixel Shift** — shifts the clock container every minute (`±25–35 px` across 7 positions in `BLOCK` mode, subtle `±8 px` grid shift in `CONTINUOUS` mode) so static subpixels are never stressed continuously.
- **Single-App Multi-Language Calendar (`EN | DE | PL`):**
  - **One `.ipk` package** covers all three languages (366/366 daily name days including Feb 29, localized weekdays/months, and fixed + Easter-based movable holidays via the embedded Meeus/Jones/Butcher algorithm).
  - **German (`DE`) — All 16 Bundesländer:** nationwide holidays plus state-specific statutory holidays (`Heilige Drei Könige`, `Internationaler Frauentag`, `Ostersonntag` & `Pfingstsonntag`, `Fronleichnam`, `Mariä Himmelfahrt`, `Weltkindertag`, `Reformationstag`, `Allerheiligen`, `Buß- und Bettag`) for `BW`, `BY`, `BE`, `BB`, `HB`, `HH`, `HE`, `MV`, `NI`, `NW`, `RP`, `SL`, `SN`, `ST`, `SH`, `TH`, and `ALL` (nationwide only).
  - **English (`EN`):** selectable `INTL`, `US`, and `UK` holiday sets plus daily name days.
  - **Polish (`PL`):** full Polish statutory/customary holidays and traditional daily name days.
- **Automatic Location Detection + Manual Override Menu:**
  - Detects country/state automatically once every 24 hours via cached `https://ipwho.is/` lookup with instant offline `Intl` timezone/locale fallback (no GPS or API key required).
  - Shows a subtle bottom-left badge (`◎ AUTO` / `⚙ manual` + language/region code).
  - Open the full-screen remote-friendly menu anytime with **`Red` (`403`)**, **`Green` (`404`)**, **`M`**, **`Info`**, or by clicking the bottom-left pill with the Magic Remote to switch **`AUTO` ↔ manual**, pick **`EN | DE | PL`**, and select a German Bundesland or `INTL`/`US`/`UK` region (persisted in `localStorage`).
- **5 High-Contrast Color Themes:** `Cyan` (`#00FFFF`), `Gold` (`#FFD700`), `Neon` (`#39FF14`), `White` (`#E2E8F0`), and `Amber` (`#FF9800`) — selectable with a single remote click with an on-screen toast banner.
- **Full LG Magic Remote & Standard Remote Support:**
  - **`Red` / `Green` / `M` / `Info` (or click bottom-left pill):** Open the Language & Region Menu (`▲`/`▼` navigate, `OK` select, `Back` close).
  - **`▲ Up` / `▼ Down` / `Yellow` / `Blue`:** Toggle `BLOCK` (Eco Stealth) ↔ `CONTINUOUS` mode.
  - **`OK` / `Enter` / `◄ Left` / `► Right` / `Space` / `Play`:** Cycle through the 5 color themes.
  - **Magic Remote Pointer Click:** Wakes the clock if dimmed in `BLOCK` mode; second click switches color theme.
  - **`Back` / `Return`:** Exits the app cleanly (or closes the Region Menu first).
- **Triple-Layer Anti-Screensaver Engine** — prevents LG webOS from interrupting the clock with the fireworks/gallery screensaver:
  1. `window.webOSSystem.setWindowProperty("screensaver", "disabled")` + `keepAlive` (and legacy `PalmSystem.enableScreensaver(false)`), refreshed every 30 s.
  2. Standard Web Screen **Wake Lock API** (`navigator.wakeLock.request("screen")`) with automatic re-acquisition on visibility restore.
  3. Hidden 2×2 `1 fps` muted HTML5 `<canvas>` → `<video>` keep-alive stream (universal Smart TV screensaver lock).
- **Lightweight & Self-Contained** — single webOS package (`~34 KB` `.ipk`), zero frameworks, fully functional offline after installation.

---

## 📸 Screenshots (Real LG OLED55C12LA, 1920×1080)

> Captured directly from the live **webOS WebAppManager** (`Chrome/79.0.3945.79`, `1920×1080`, `DPR 2`) running on an **LG OLED55C12LA**.

### 1. Continuous Mode — Cyan (English / US)
![Clock5LGTV Continuous Mode Cyan](docs/01-continuous-cyan.png)

### 2. Continuous Mode — Gold (German / Bavaria Holiday & Name Days)
![Clock5LGTV Gold Holiday View](docs/02-gold-holiday.png)

### 3. Remote-Friendly Language & Region Menu (All 16 German States)
![Clock5LGTV Region Menu Overlay](docs/03-region-menu.png)

### 4. Block Mode (Eco Stealth) — Dimmed Amber OLED Protection (Polish)
![Clock5LGTV Block Mode Eco Stealth Amber](docs/04-block-eco-amber.png)

### 5. Continuous Mode — Neon Green (With Theme Toast Banner)
![Clock5LGTV Neon Green with Toast](docs/03-neon-toast.png)

---

## 🏗️ Architecture & Project Structure

```text
lg-tv-clock5/
├── Clock5LGTV/
│   ├── appinfo.json              # webOS manifest (id, v1.1.0, 1920x1080, uiRevision 2)
│   ├── index.html                # UI, modes, themes, Pixel Shift, region menu, IP auto-detect & Wake Lock
│   ├── calendar.js               # Offline Easter algorithm, EN/DE/PL holidays, 16 Bundesländer & 366 name days
│   ├── icon.png                  # Launcher icon
│   ├── icon200.png               # 200×200 icon asset
│   └── largeIcon.png             # Large launcher icon
├── docs/                         # Real LG OLED TV screenshots (1920×1080)
├── build_ipk.py                  # Pure-Python .ipk packager (reads version from appinfo.json)
├── LICENSE                       # MIT
├── README.md                     # English documentation
├── README.de.md                  # German documentation
└── README.pl.md                  # Polish documentation
```

---

## 📺 Tested Hardware & LG webOS Software Details

Verified live on a physical **LG C1 55" 4K OLED** television:

| Parameter | Verified Value |
| :--- | :--- |
| **TV Model** | **LG `OLED55C12LA`** (55" 4K UHD OLED) |
| **webOS SDK Version** | **`6.5.3`** (LG webOS 6.x) |
| **Firmware Version** | **`03.53.45`** |
| **OTA ID** | `HE_DTV_W21O_AFABATAA` |
| **Board / Platform** | `O20N_DVB_EU` (`kcl4tv`, `aarch64` 64-bit ARM, 3 CPU cores) |
| **Linux Kernel** | `4.4.84-229.kcl4tv.6` (`SMP PREEMPT`, Sep 2025) |
| **System Memory** | `2615 MB` RAM (~2.6 GiB) + `599 MB` swap |
| **Browser Engine** | `WebAppManager` / `Chrome/79.0.3945.79` (`Web0S; Linux/SmartTV`) |
| **App Viewport / Panel** | `1920×1080` (`DPR 2`) rendered on `3840×2160` UHD panel |
| **App Package ID** | `com.antigravity.clock5lgtv` (`v1.1.0`) |

---

## 📥 Download `.ipk` & Step-by-Step Installation

A ready-to-install webOS package is attached to the latest GitHub Release:

👉 **[Download `com.antigravity.clock5lgtv_1.1.0_all.ipk` from Releases](https://github.com/ostrowto/lg-tv-clock5/releases/latest)**

### Prerequisites — What You Need to Download
1. **Free LG Developer Account:** register at [webostv.developer.lge.com](https://webostv.developer.lge.com/).
2. **On your LG TV (LG Content Store):** search for and install the official **`Developer Mode`** app.
3. **On your PC (pick ONE method):**
   - **Option A — GUI (Recommended & Easiest):** download **[webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop/releases)** (Windows `.msi`/`.exe`, macOS `.dmg`, or Linux `.AppImage`).
   - **Option B — Official CLI:** install [Node.js](https://nodejs.org/) and then the official webOS CLI:
     ```bash
     npm install -g @webos-tools/cli
     ```

### Step 1 — Enable Developer Mode on the LG TV
1. Open the **`Developer Mode`** app on your TV and sign in with your LG Developer account.
2. Switch **`Dev Mode Status`** to **`ON`** and let the TV reboot when prompted.
3. Re-open **`Developer Mode`**, switch **`Key Server`** to **`ON`**, and note the **TV IP address** and **6-character Passphrase** shown on screen.

### Step 2 — Install `Clock5LGTV` (Option A: webOS Dev Manager GUI)
1. Launch **webOS Dev Manager** on your computer (same Wi-Fi/LAN as the TV).
2. Click **Add Device** → enter the TV **IP address**, **Passphrase**, and port **`9922`** (user `prisoner`).
3. Open **Apps** → **Install** → select the downloaded **`com.antigravity.clock5lgtv_1.1.0_all.ipk`**.
4. Launch **Clock5LGTV** directly from the TV's home bar or from Dev Manager.

### Step 2 — Install `Clock5LGTV` (Option B: Official CLI)
```bash
# 1. Register your TV (use the IP and port 9922 shown in Developer Mode)
ares-setup-device --add mylgtv -i "host=<TV_IP>" -i "port=9922" -i "username=prisoner"

# 2. Fetch the SSH key (enter the 6-character Passphrase shown on the TV)
ares-novacom --device mylgtv --getkey

# 3. Install and launch Clock5LGTV
ares-install --device mylgtv com.antigravity.clock5lgtv_1.1.0_all.ipk
ares-launch --device mylgtv com.antigravity.clock5lgtv
```

> **Tip:** LG automatically expires Developer Mode sessions after a countdown (visible in the TV's Developer Mode app). Tap **`Extend`** occasionally so your sideloaded apps stay installed.

---

## 🛠️ Rebuild `.ipk` From Source (No SDK Required)

You do **not** need Node.js or the LG webOS SDK to build the `.ipk` — `build_ipk.py` creates a valid Debian AR/tar.gz `.ipk` using only the **Python 3 standard library**:

```bash
git clone https://github.com/ostrowto/lg-tv-clock5.git
cd lg-tv-clock5
python build_ipk.py
```

This generates `com.antigravity.clock5lgtv_1.1.0_all.ipk` (~34 KB) ready to install on any LG webOS TV.

---

## 📚 Calendar Data Attribution

Daily English and German name-day lists combine open MIT-licensed datasets with the built-in Polish calendar and Easter rule engine:

- [xnekv03/nameday-api](https://github.com/xnekv03/nameday-api) (MIT)
- [WadohS/hacs-ephemeride](https://github.com/WadohS/hacs-ephemeride) (MIT)

---

## Related Projects

- [**atomic-clock5**](https://github.com/ostrowto/atomic-clock5) — Android NTP-synchronized desk & bedside clock (Jetpack Compose, Material 3, multi-language calendar).
- [**atomic-clock6-weather**](https://github.com/ostrowto/atomic-clock6-weather) — Android edition with live Open-Meteo weather, 24-hour location detection & regional holidays.
- [**stock-clock-one**](https://github.com/ostrowto/stock-clock-one) — dual-timezone market clock & live stock monitor (Top 20 NASDAQ + Warsaw GPW).
- [**wifi-diag-3d**](https://github.com/ostrowto/wifi-diag-3d) — real-time 3D Wi-Fi heatmap & LAN diagnostics for Android.

---

## License

[MIT](LICENSE) © 2026 ostrowto
