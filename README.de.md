# Clock5LGTV (LG webOS OLED-Uhr)

<p>
  <a href="README.md">🇬🇧 English</a> &nbsp;|&nbsp;
  <strong>🇩🇪 Deutsch</strong> &nbsp;|&nbsp;
  <a href="README.pl.md">🇵🇱 Polski</a>
</p>

**Vollbild-, OLED-schonende Tisch- und Wohnzimmeruhr für LG webOS Smart TVs — entwickelt mit reinem HTML5, CSS3 und Vanilla JavaScript, mit Eco-Stealth-Block-Modus (5 s an / 55 s aus pro Minute), dynamischem OLED Pixel Shift, 5 Farbthemen, integriertem Mehrsprachen-Kalender (`EN | DE | PL`) inklusive aller 16 deutschen Bundesländer, automatischer Standorterkennung mit Auswahlmenü, Magic-Remote-Steuerung und dreifacher Bildschirmschoner-Sperre.**

![Clock5LGTV — Dauerbetrieb Cyan (LG OLED55C12LA)](docs/01-continuous-cyan.png)

---

## ✨ Hauptfunktionen

- **Zwei OLED-schonende Anzeigemodi:**
  - **`BLOCK` (Eco Stealth, Standard)** — hält das OLED-Panel 55 Sekunden jeder Minute komplett schwarz und blendet in den ersten 5 Sekunden (`:00–:04`) eine monumentale (`22vw`) Uhr mit ultra-niedriger Deckkraft (`0.38`) **ohne Leuchteffekt / ohne Textschatten** ein. Jeder Tastendruck auf der Fernbedienung weckt die Uhr sofort für 6 Sekunden.
  - **`CONTINUOUS` (Dauerbetrieb)** — zeigt Stunden, Minuten, Sekunden, Wochentag, Datum und wechselnde Infozeile dauerhaft auf echtem Schwarz (`#000000`) mit feinem Mikro-Pixel-Shift.
- **Dynamischer OLED Pixel Shift** — verschiebt die Uhr jede Minute (`±25–35 px` über 7 Positionen im `BLOCK`-Modus, subtiler `±8 px`-Versatz im `CONTINUOUS`-Modus), damit keine statischen Subpixel dauerhaft belastet werden.
- **Eine App mit Mehrsprachen-Kalender (`EN | DE | PL`):**
  - **Ein einziges `.ipk`-Paket** enthält alle drei Sprachen (366/366 tägliche Namenstage inkl. 29. Februar, lokalisierte Wochentage/Monate sowie feste und bewegliche Feiertage per Meeus/Jones/Butcher-Osteralgorithmus).
  - **Deutsch (`DE`) — Alle 16 Bundesländer:** bundeseinheitliche Feiertage plus länderspezifische gesetzliche Feiertage (`Heilige Drei Könige`, `Internationaler Frauentag`, `Ostersonntag` & `Pfingstsonntag`, `Fronleichnam`, `Mariä Himmelfahrt`, `Weltkindertag`, `Reformationstag`, `Allerheiligen`, `Buß- und Bettag`) für `BW`, `BY`, `BE`, `BB`, `HB`, `HH`, `HE`, `MV`, `NI`, `NW`, `RP`, `SL`, `SN`, `ST`, `SH`, `TH` sowie `ALL` (nur bundesweit).
  - **Englisch (`EN`):** wählbare Regionen `INTL`, `US` und `UK` samt täglichen Namenstagen.
  - **Polnisch (`PL`):** vollständige polnische Feiertage und traditionelle Namenstage.
- **Automatische Standorterkennung + manuelles Auswahlmenü:**
  - Erkennt Land/Bundesland automatisch alle 24 Stunden per zwischengespeichertem `https://ipwho.is/`-Abruf mit sofortigem Offline-Fallback über `Intl`-Zeitzone/Sprache (ohne GPS oder API-Schlüssel).
  - Zeigt unten links ein dezentes Badge (`◎ AUTO` / `⚙ manuell` + Sprach-/Regionscode).
  - Das Vollbild-Menü für die Fernbedienung lässt sich jederzeit über **`Rot` (`403`)**, **`Grün` (`404`)**, **`M`**, **`Info`** oder per Klick auf das Badge mit der Magic Remote öffnen — zum Umschalten **`AUTO` ↔ manuell**, **`EN | DE | PL`** sowie Auswahl des Bundeslandes oder von `INTL`/`US`/`UK` (gespeichert in `localStorage`).
- **5 kontrastreiche Farbthemen:** `Cyan` (`#00FFFF`), `Gold` (`#FFD700`), `Neon` (`#39FF14`), `Weiß` (`#E2E8F0`) und `Bernstein` (`#FF9800`) — mit einem Klick umschaltbar inklusive kurzem Toast-Banner.
- **Volle Unterstützung für LG Magic Remote und Standard-Fernbedienung:**
  - **`Rot` / `Grün` / `M` / `Info` (oder Klick auf das Badge unten links):** Sprach- und Regionsmenü öffnen (`▲`/`▼` navigieren, `OK` wählen, `Zurück` schließen).
  - **`▲ Hoch` / `▼ Runter` / `Gelb` / `Blau`:** Wechselt zwischen `BLOCK` (Eco Stealth) und `CONTINUOUS`.
  - **`OK` / `Enter` / `◄ Links` / `► Rechts` / `Leertaste` / `Play`:** Schaltet die 5 Farbthemen durch.
  - **Magic-Remote-Klick:** Weckt die Uhr im abgedunkelten `BLOCK`-Modus; ein zweiter Klick wechselt das Farbthema.
  - **`Zurück` / `Return`:** Beendet die App sauber (bzw. schließt zuerst das Regionsmenü).
- **Dreifache Anti-Screensaver-Sperre** — verhindert, dass LG webOS die Uhr durch den integrierten Bildschirmschoner unterbricht:
  1. `window.webOSSystem.setWindowProperty("screensaver", "disabled")` + `keepAlive` (sowie `PalmSystem.enableScreensaver(false)`), alle 30 s erneuert.
  2. Standard **Web Screen Wake Lock API** (`navigator.wakeLock.request("screen")`) mit automatischer Erneuerung beim Wiederherstellen der Sichtbarkeit.
  3. Unsichtbarer 2×2-Pixel-Videostream mit `1 fps` (stummgeschaltetes `<canvas>` → `<video>`), der zuverlässig den TV-Bildschirmschoner blockiert.
- **Kompakt & eigenständig** — einzelnes webOS-Paket (`~34 KB` `.ipk`), keine Frameworks, nach der Installation vollständig offline nutzbar.

---

## 📸 Screenshots (Echter LG OLED55C12LA, 1920×1080)

> Direkt vom laufenden **webOS WebAppManager** (`Chrome/79.0.3945.79`, `1920×1080`, `DPR 2`) auf einem **LG OLED55C12LA** aufgenommen.

### 1. Dauerbetrieb — Cyan (Englisch / US)
![Clock5LGTV Dauerbetrieb Cyan](docs/01-continuous-cyan.png)

### 2. Dauerbetrieb — Gold (Deutsch / Bayern Feiertag & Namenstage)
![Clock5LGTV Gold Feiertagsansicht](docs/02-gold-holiday.png)

### 3. Sprach- & Regionsmenü für die Fernbedienung (alle 16 Bundesländer)
![Clock5LGTV Regionsmenü](docs/03-region-menu.png)

### 4. Block-Modus (Eco Stealth) — Gedimmtes Bernstein zum OLED-Schutz (Polnisch)
![Clock5LGTV Block-Modus Eco Stealth Bernstein](docs/04-block-eco-amber.png)

### 5. Dauerbetrieb — Neongrün (mit Farbwechsel-Banner)
![Clock5LGTV Neongrün mit Toast](docs/03-neon-toast.png)

---

## 🏗️ Architektur & Projektstruktur

```text
lg-tv-clock5/
├── Clock5LGTV/
│   ├── appinfo.json              # webOS-Manifest (ID, v1.1.0, 1920x1080, uiRevision 2)
│   ├── index.html                # UI, Modi, Themen, Pixel Shift, Regionsmenü, IP-Erkennung & Wake Lock
│   ├── calendar.js               # Offline-Osteralgorithmus, EN/DE/PL-Feiertage, 16 Bundesländer & 366 Namenstage
│   ├── icon.png                  # App-Symbol
│   ├── icon200.png               # 200×200-Symbol
│   └── largeIcon.png             # Großes App-Symbol
├── docs/                         # Echte LG-OLED-TV-Screenshots (1920×1080)
├── build_ipk.py                  # Reiner Python-.ipk-Packer (liest Version aus appinfo.json)
├── LICENSE                       # MIT
├── README.md                     # Englische Dokumentation
├── README.de.md                  # Deutsche Dokumentation
└── README.pl.md                  # Polnische Dokumentation
```

---

## 📺 Getestete Hardware & LG webOS-Software

Live verifiziert auf einem physischen **LG C1 55" 4K OLED**-Fernseher:

| Parameter | Verifizierter Wert |
| :--- | :--- |
| **TV-Modell** | **LG `OLED55C12LA`** (55" 4K UHD OLED) |
| **webOS SDK-Version** | **`6.5.3`** (LG webOS 6.x) |
| **Firmware-Version** | **`03.53.45`** |
| **OTA-ID** | `HE_DTV_W21O_AFABATAA` |
| **Board / Plattform** | `O20N_DVB_EU` (`kcl4tv`, `aarch64` 64-Bit-ARM, 3 CPU-Kerne) |
| **Linux-Kernel** | `4.4.84-229.kcl4tv.6` (`SMP PREEMPT`, Sep 2025) |
| **Arbeitsspeicher** | `2615 MB` RAM (~2,6 GiB) + `599 MB` Swap |
| **Browser-Engine** | `WebAppManager` / `Chrome/79.0.3945.79` (`Web0S; Linux/SmartTV`) |
| **Viewport / Panel** | `1920×1080` (`DPR 2`) auf `3840×2160` UHD-Panel |
| **App-Paket-ID** | `com.antigravity.clock5lgtv` (`v1.1.0`) |

---

## 📥 `.ipk` herunterladen & Schritt-für-Schritt-Installation

Das fertige webOS-Installationspaket liegt im neuesten GitHub-Release bereit:

👉 **[`com.antigravity.clock5lgtv_1.1.0_all.ipk` aus Releases herunterladen](https://github.com/ostrowto/lg-tv-clock5/releases/latest)**

### Voraussetzungen — Was heruntergeladen werden muss
1. **Kostenloses LG-Developer-Konto:** registrieren unter [webostv.developer.lge.com](https://webostv.developer.lge.com/).
2. **Auf dem LG-TV (LG Content Store):** die offizielle App **`Developer Mode`** suchen und installieren.
3. **Auf dem PC (EINE Option wählen):**
   - **Option A — GUI (empfohlen & am einfachsten):** **[webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop/releases)** herunterladen (Windows `.msi`/`.exe`, macOS `.dmg` oder Linux `.AppImage`).
   - **Option B — Offizielle CLI:** [Node.js](https://nodejs.org/) installieren und anschließend die offizielle webOS-CLI:
     ```bash
     npm install -g @webos-tools/cli
     ```

### Schritt 1 — Developer Mode auf dem LG-TV aktivieren
1. Die App **`Developer Mode`** auf dem TV öffnen und mit dem LG-Developer-Konto anmelden.
2. **`Dev Mode Status`** auf **`ON`** schalten und den TV nach Aufforderung neu starten.
3. **`Developer Mode`** erneut öffnen, **`Key Server`** auf **`ON`** schalten und **IP-Adresse** sowie die **6-stellige Passphrase** notieren.

### Schritt 2 — `Clock5LGTV` installieren (Option A: webOS Dev Manager GUI)
1. **webOS Dev Manager** auf dem Computer starten (im selben WLAN/LAN wie der TV).
2. **Add Device** klicken → **TV-IP-Adresse**, **Passphrase** und Port **`9922`** (Benutzer `prisoner`) eingeben.
3. **Apps** → **Install** → die heruntergeladene Datei **`com.antigravity.clock5lgtv_1.1.0_all.ipk`** auswählen.
4. **Clock5LGTV** direkt aus der TV-Startleiste oder im Dev Manager starten.

### Schritt 2 — `Clock5LGTV` installieren (Option B: Offizielle CLI)
```bash
# 1. TV registrieren (IP und Port 9922 aus der Developer-Mode-App verwenden)
ares-setup-device --add mylgtv -i "host=<TV_IP>" -i "port=9922" -i "username=prisoner"

# 2. SSH-Schlüssel abrufen (6-stellige Passphrase vom TV eingeben)
ares-novacom --device mylgtv --getkey

# 3. Clock5LGTV installieren und starten
ares-install --device mylgtv com.antigravity.clock5lgtv_1.1.0_all.ipk
ares-launch --device mylgtv com.antigravity.clock5lgtv
```

> **Tipp:** LG beendet Developer-Mode-Sitzungen nach einem Countdown (in der TV-App sichtbar). Gelegentlich **`Extend`** drücken, damit die manuell installierten Apps erhalten bleiben.

---

## 🛠️ `.ipk` aus dem Quellcode bauen (ohne SDK)

Für das Erstellen der `.ipk`-Datei werden **weder Node.js noch das LG webOS SDK** benötigt — `build_ipk.py` erzeugt ein gültiges Debian-AR/tar.gz-`.ipk` ausschließlich mit der **Python-3-Standardbibliothek**:

```bash
git clone https://github.com/ostrowto/lg-tv-clock5.git
cd lg-tv-clock5
python build_ipk.py
```

Dadurch entsteht `com.antigravity.clock5lgtv_1.1.0_all.ipk` (~34 KB), direkt bereit für jeden LG webOS TV.

---

## 📚 Quellen der Kalenderdaten

Die täglichen deutschen und englischen Namenstagslisten kombinieren freie MIT-lizenzierte Datensätze mit dem integrierten polnischen Kalender und der Osterformel:

- [xnekv03/nameday-api](https://github.com/xnekv03/nameday-api) (MIT)
- [WadohS/hacs-ephemeride](https://github.com/WadohS/hacs-ephemeride) (MIT)

---

## Verwandte Projekte

- [**atomic-clock5**](https://github.com/ostrowto/atomic-clock5) — NTP-synchronisierte Android-Tisch- und Nachttischuhr (Jetpack Compose, Material 3, Mehrsprachen-Kalender).
- [**atomic-clock6-weather**](https://github.com/ostrowto/atomic-clock6-weather) — Android-Version mit Live-Wetter (Open-Meteo), 24-Stunden-Standorterkennung und regionalen Feiertagen.
- [**stock-clock-one**](https://github.com/ostrowto/stock-clock-one) — Börsenuhr mit zwei Zeitzonen & Live-Kursmonitor (Top 20 NASDAQ + Warschau GPW).
- [**wifi-diag-3d**](https://github.com/ostrowto/wifi-diag-3d) — Echtzeit-3D-WLAN-Heatmap & LAN-Diagnose für Android.

---

## Lizenz

[MIT](LICENSE) © 2026 ostrowto
