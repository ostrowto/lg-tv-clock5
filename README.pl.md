# Clock5LGTV (Zegar OLED dla LG webOS)

<p>
  <a href="README.md">🇬🇧 English</a> &nbsp;|&nbsp;
  <a href="README.de.md">🇩🇪 Deutsch</a> &nbsp;|&nbsp;
  <strong>🇵🇱 Polski</strong>
</p>

**Pełnoekranowy, bezpieczny dla matryc OLED zegar do salonu na telewizory LG webOS Smart TV — stworzony w czystym HTML5, CSS3 i vanilla JavaScript, z trybem Eco Stealth Block Mode (5 s świecenia / 55 s czerni na minutę), dynamicznym OLED Pixel Shift, 5 motywami kolorów, wbudowanym wielojęzycznym kalendarzem (`EN | DE | PL`) ze wszystkimi 16 niemieckimi landami, automatycznym wykrywaniem lokalizacji i menu ręcznej zmiany, obsługą pilota Magic Remote oraz potrójną blokadą wygaszacza ekranu.**

![Clock5LGTV — Tryb ciągły Cyjan (LG OLED55C12LA)](docs/01-continuous-cyan.png)

---

## ✨ Główne funkcje

- **Dwa tryby bezpieczne dla OLED:**
  - **`BLOCK` (Eco Stealth, domyślny)** — utrzymuje panel OLED w pełnej czerni przez 55 sekund każdej minuty i przez pierwsze 5 sekund (`:00–:04`) delikatnie pokazuje monumentalny (`22vw`) zegar przy minimalnej jasności (`0.38`) **bez poświaty / bez cienia tekstu**. Dowolny przycisk na pilocie natychmiast wybudza zegar na 6 sekund.
  - **`CONTINUOUS` (Tryb ciągły)** — stale wyświetla godziny, minuty, sekundy, dzień tygodnia, datę oraz naprzemienny pasek informacji na prawdziwej czerni (`#000000`) z subtelnym mikro-Pixel Shiftem.
- **Dynamiczny OLED Pixel Shift** — co minutę przesuwa kontener zegara (`±25–35 px` w 7 pozycjach w trybie `BLOCK`, delikatne `±8 px` w trybie ciągłym), dzięki czemu piksele matrycy nie są jednostajnie obciążane.
- **Jedna aplikacja z wielojęzycznym kalendarzem (`EN | DE | PL`):**
  - **Jeden pakiet `.ipk`** obsługuje wszystkie trzy języki (366/366 imienin z 29 lutego, zlokalizowane dni tygodnia i miesiące oraz święta stałe i ruchome liczone algorytmem Wielkanocy Meeusa/Jonesa/Butchera).
  - **Niemiecki (`DE`) — wszystkie 16 krajów związkowych (Bundesländer):** święta ogólnokrajowe oraz regionalne (`Heilige Drei Könige`, `Internationaler Frauentag`, `Ostersonntag` i `Pfingstsonntag`, `Fronleichnam`, `Mariä Himmelfahrt`, `Weltkindertag`, `Reformationstag`, `Allerheiligen`, `Buß- und Bettag`) dla `BW`, `BY`, `BE`, `BB`, `HB`, `HH`, `HE`, `MV`, `NI`, `NW`, `RP`, `SL`, `SN`, `ST`, `SH`, `TH` oraz `ALL` (tylko ogólnoniemieckie).
  - **Angielski (`EN`):** wybór zestawu świąt `INTL`, `US` lub `UK` oraz codzienne imieniny.
  - **Polski (`PL`):** pełna baza polskich świąt i tradycyjnych imienin.
- **Automatyczne wykrywanie lokalizacji + menu ręcznego wyboru:**
  - Raz na 24 godziny automatycznie wykrywa kraj i land przez buforowane zapytanie `https://ipwho.is/` z natychmiastowym działaniem offline na podstawie strefy czasowej/języka `Intl` (bez GPS i kluczy API).
  - W lewym dolnym rogu wyświetla dyskretną plakietkę (`◎ AUTO` / `⚙ ręczny` + kod języka i regionu).
  - Pełnoekranowe menu pod pilota otworzysz w dowolnej chwili przyciskami **`Czerwony` (`403`)**, **`Zielony` (`404`)**, **`M`**, **`Info`** lub klikając plakietkę pilotem Magic Remote — przełączysz w nim **`AUTO` ↔ ręcznie**, **`EN | DE | PL`** oraz konkretny land lub region `INTL`/`US`/`UK` (zapisywane w `localStorage`).
- **5 kontrastowych motywów kolorystycznych:** `Cyjan` (`#00FFFF`), `Złoty` (`#FFD700`), `Neon` (`#39FF14`), `Biel` (`#E2E8F0`) oraz `Bursztyn` (`#FF9800`) — przełączane jednym kliknięciem z komunikatem na górze ekranu.
- **Pełna obsługa pilota LG Magic Remote oraz klasycznego pilota:**
  - **`Czerwony` / `Zielony` / `M` / `Info` (lub klik plakietki w lewym dolnym rogu):** otwarcie menu języka i regionu (`▲`/`▼` nawigacja, `OK` wybór, `Wstecz` zamknięcie).
  - **`▲ Góra` / `▼ Dół` / `Żółty` / `Niebieski`:** przełączanie trybu `BLOCK` (Eco Stealth) ↔ `CONTINUOUS`.
  - **`OK` / `Enter` / `◄ Lewo` / `► Prawo` / `Spacja` / `Play`:** zmiana jednego z 5 motywów kolorów.
  - **Kliknięcie kursorem Magic Remote:** wybudza zegar w wygaszonym trybie `BLOCK`; drugie kliknięcie zmienia motyw.
  - **`Wstecz` / `Return`:** czyste zamknięcie aplikacji (lub najpierw zamknięcie menu regionu).
- **Potrójna blokada wygaszacza ekranu (Anti-Screensaver)** — zapobiega włączaniu fajerwerków/galerii przez system LG webOS:
  1. `window.webOSSystem.setWindowProperty("screensaver", "disabled")` + `keepAlive` (oraz `PalmSystem.enableScreensaver(false)`), odświeżane co 30 s.
  2. Standardowe **Web Screen Wake Lock API** (`navigator.wakeLock.request("screen")`) z automatycznym ponowieniem po powrocie widoczności.
  3. Ukryty strumień wideo 2×2 `1 fps` (wyciszone `<canvas>` → `<video>`), uniwersalna blokada wygaszacza na telewizorach Smart TV.
- **Lekka i samodzielna** — jeden pakiet webOS (`~34 KB` `.ipk`), bez frameworków, działa offline po instalacji.

---

## 📸 Zrzuty ekranu (prawdziwy LG OLED55C12LA, 1920×1080)

> Przechwycone bezpośrednio z działającego **webOS WebAppManager** (`Chrome/79.0.3945.79`, `1920×1080`, `DPR 2`) na telewizorze **LG OLED55C12LA**.

### 1. Tryb ciągły — Cyjan (angielski / US)
![Clock5LGTV Tryb ciągły Cyjan](docs/01-continuous-cyan.png)

### 2. Tryb ciągły — Złoty (niemiecki / Bawaria: święto i imieniny)
![Clock5LGTV Złoty widok świąteczny](docs/02-gold-holiday.png)

### 3. Menu języka i regionu pod pilota (wszystkie 16 landów)
![Clock5LGTV Menu regionu](docs/03-region-menu.png)

### 4. Tryb Block Mode (Eco Stealth) — przyciemniony Bursztyn (polski)
![Clock5LGTV Block Mode Eco Stealth Bursztyn](docs/04-block-eco-amber.png)

### 5. Tryb ciągły — Neonowa zieleń (z banerem zmiany motywu)
![Clock5LGTV Neon z banerem](docs/03-neon-toast.png)

---

## 🏗️ Architektura i struktura projektu

```text
lg-tv-clock5/
├── Clock5LGTV/
│   ├── appinfo.json              # Manifest webOS (ID, v1.1.0, 1920x1080, uiRevision 2)
│   ├── index.html                # UI, tryby, motywy, Pixel Shift, menu regionu, auto-IP i Wake Lock
│   ├── calendar.js               # Algorytm Wielkanocy offline, święta EN/DE/PL, 16 landów i 366 imienin
│   ├── icon.png                  # Ikona aplikacji
│   ├── icon200.png               # Ikona 200×200
│   └── largeIcon.png             # Duża ikona aplikacji
├── docs/                         # Prawdziwe zrzuty z TV LG OLED (1920×1080)
├── build_ipk.py                  # Czysty skrypt Python pakujący .ipk (czyta wersję z appinfo.json)
├── LICENSE                       # MIT
├── README.md                     # Dokumentacja angielska
├── README.de.md                  # Dokumentacja niemiecka
└── README.pl.md                  # Dokumentacja polska
```

---

## 📺 Testowany sprzęt i oprogramowanie LG webOS

Zweryfikowane na żywo na fizycznym telewizorze **LG C1 55" 4K OLED**:

| Parametr | Zweryfikowana wartość |
| :--- | :--- |
| **Model telewizora** | **LG `OLED55C12LA`** (55" 4K UHD OLED) |
| **Wersja webOS SDK** | **`6.5.3`** (LG webOS 6.x) |
| **Wersja oprogramowania (FW)** | **`03.53.45`** |
| **Identyfikator OTA** | `HE_DTV_W21O_AFABATAA` |
| **Płyta / platforma** | `O20N_DVB_EU` (`kcl4tv`, `aarch64` 64-bit ARM, 3 rdzenie CPU) |
| **Jądro Linux** | `4.4.84-229.kcl4tv.6` (`SMP PREEMPT`, wrzesień 2025) |
| **Pamięć RAM** | `2615 MB` RAM (~2.6 GiB) + `599 MB` swap |
| **Silnik przeglądarki** | `WebAppManager` / `Chrome/79.0.3945.79` (`Web0S; Linux/SmartTV`) |
| **Rozdzielczość / panel** | `1920×1080` (`DPR 2`) na panelu `3840×2160` UHD |
| **ID pakietu aplikacji** | `com.antigravity.clock5lgtv` (`v1.1.0`) |

---

## 📥 Pobranie `.ipk` i instrukcja instalacji krok po kroku

Gotowy do instalacji pakiet webOS znajduje się w najnowszym wydaniu na GitHubie:

👉 **[Pobierz `com.antigravity.clock5lgtv_1.1.0_all.ipk` z Releases](https://github.com/ostrowto/lg-tv-clock5/releases/latest)**

### Co trzeba wcześniej pobrać
1. **Darmowe konto LG Developer:** rejestracja na [webostv.developer.lge.com](https://webostv.developer.lge.com/).
2. **Na telewizorze LG (LG Content Store):** wyszukaj i zainstaluj oficjalną aplikację **`Developer Mode`**.
3. **Na komputerze (wybierz JEDNĄ metodę):**
   - **Opcja A — GUI (najłatwiejsza i zalecana):** pobierz **[webOS Dev Manager](https://github.com/webosbrew/dev-manager-desktop/releases)** (Windows `.msi`/`.exe`, macOS `.dmg` lub Linux `.AppImage`).
   - **Opcja B — Oficjalne CLI:** zainstaluj [Node.js](https://nodejs.org/), a następnie oficjalne narzędzie webOS CLI:
     ```bash
     npm install -g @webos-tools/cli
     ```

### Krok 1 — Włącz tryb dewelopera na telewizorze LG
1. Uruchom aplikację **`Developer Mode`** na TV i zaloguj się na swoje konto LG Developer.
2. Przełącz **`Dev Mode Status`** na **`ON`** i uruchom TV ponownie po pojawieniu się monitu.
3. Ponownie otwórz **`Developer Mode`**, włącz **`Key Server`** na **`ON`** oraz zapisz **adres IP telewizora** i **6-znakowe hasło (Passphrase)**.

### Krok 2 — Zainstaluj `Clock5LGTV` (Opcja A: webOS Dev Manager GUI)
1. Uruchom **webOS Dev Manager** na komputerze (w tej samej sieci Wi-Fi/LAN co TV).
2. Kliknij **Add Device** → podaj **adres IP TV**, **Passphrase** i port **`9922`** (użytkownik `prisoner`).
3. Wejdź w **Apps** → **Install** → wskaż pobrany plik **`com.antigravity.clock5lgtv_1.1.0_all.ipk`**.
4. Uruchom **Clock5LGTV** z paska aplikacji na TV lub bezpośrednio z Dev Managera.

### Krok 2 — Zainstaluj `Clock5LGTV` (Opcja B: Oficjalne CLI)
```bash
# 1. Dodaj TV (użyj adresu IP i portu 9922 z aplikacji Developer Mode)
ares-setup-device --add mylgtv -i "host=<TV_IP>" -i "port=9922" -i "username=prisoner"

# 2. Pobierz klucz SSH (wpisz 6-znakowe hasło Passphrase z ekranu TV)
ares-novacom --device mylgtv --getkey

# 3. Zainstaluj i uruchom Clock5LGTV
ares-install --device mylgtv com.antigravity.clock5lgtv_1.1.0_all.ipk
ares-launch --device mylgtv com.antigravity.clock5lgtv
```

> **Wskazówka:** sesja trybu dewelopera w LG wygasa po określonym czasie (licznik widać w aplikacji na TV). Warto co jakiś czas nacisnąć przycisk **`Extend`**, aby zainstalowane ręcznie aplikacje pozostały na telewizorze.

---

## 🛠️ Budowanie `.ipk` ze źródeł (bez SDK)

Do zbudowania pakietu `.ipk` **nie potrzeba Node.js ani SDK LG webOS** — skrypt `build_ipk.py` tworzy poprawne archiwum Debian AR/tar.gz `.ipk` wyłącznie z użyciem **biblioteki standardowej Pythona 3**:

```bash
git clone https://github.com/ostrowto/lg-tv-clock5.git
cd lg-tv-clock5
python build_ipk.py
```

W wyniku powstaje plik `com.antigravity.clock5lgtv_1.1.0_all.ipk` (~34 KB), gotowy do instalacji na dowolnym telewizorze LG webOS.

---

## 📚 Źródła danych kalendarza

Listy codziennych imienin angielskich i niemieckich łączą otwarte zbiory na licencji MIT z wbudowanym polskim kalendarzem i algorytmem Wielkanocy:

- [xnekv03/nameday-api](https://github.com/xnekv03/nameday-api) (MIT)
- [WadohS/hacs-ephemeride](https://github.com/WadohS/hacs-ephemeride) (MIT)

---

## Powiązane projekty

- [**atomic-clock5**](https://github.com/ostrowto/atomic-clock5) — zsynchronizowany przez NTP zegar biurkowy i nocny na Androida (Jetpack Compose, Material 3, kalendarz wielojęzyczny).
- [**atomic-clock6-weather**](https://github.com/ostrowto/atomic-clock6-weather) — wersja na Androida z pogodą na żywo (Open-Meteo), lokalizacją co 24 h i świętami regionalnymi.
- [**stock-clock-one**](https://github.com/ostrowto/stock-clock-one) — zegar giełdowy dwóch stref czasowych i monitor notowań (Top 20 NASDAQ + GPW Warszawa).
- [**wifi-diag-3d**](https://github.com/ostrowto/wifi-diag-3d) — mapa ciepła Wi-Fi 3D na żywo i diagnostyka sieci LAN dla Androida.

---

## Licencja

[MIT](LICENSE) © 2026 ostrowto
