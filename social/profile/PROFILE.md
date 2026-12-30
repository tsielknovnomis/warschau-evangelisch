# Profile auf allen Plattformen

Überall dasselbe Bild, derselbe Name, derselbe Ton. Ziel jedes Profils: Menschen in die WhatsApp-Gruppe holen und zum Gottesdienst einladen.

**Name überall:** Evangelisch in Warschau
**Handle (wo frei):** warschau.evangelisch (X: `warschau_ev`, dort höchstens 15 Zeichen und kein Punkt)
**Links:** ein Feld → WhatsApp-Gruppe; zwei Felder → zuerst WhatsApp-Gruppe, dann Website. Zum Weitergeben an Simon: `FUER-SIMON.txt`.
**Link überall:** https://chat.whatsapp.com/DNeiA39J18v9kVa5ShSQM8 (WhatsApp-Gruppe); zweiter Link, wo möglich: https://warschau-evangelisch.de

## Dateien

| Plattform | Profilbild | Banner |
|---|---|---|
| Instagram | `profilbild.png` (1080×1080) | gibt es nicht |
| Facebook | `profilbild.png` | `facebook-titelbild.png` (1640×624) |
| YouTube | `profilbild.png` | `youtube-banner.png` (2560×1440, Text in der sicheren Mitte) |
| X | `profilbild.png` | `x-header.png` (1500×500) |
| TikTok | `profilbild.png` | gibt es nicht |

Banner neu erzeugen: in `social/templates/` `python3 -m http.server 8321`, dann `banner.html?p=youtube` (2560×1440) oder `banner.html?p=x` (1500×500) mit Chrome headless als Screenshot.

## Beschreibungen

### Instagram (Bio, max. 150 Zeichen)
```
Evangelische Gemeinde auf Deutsch in Warschau ✝️
⛪ Gottesdienst jeden 2. + 4. Sonntag, 9:30 · Miodowa 21
👇 Termine zuerst in der WhatsApp-Gruppe
```
Kategorie: Religiöse Organisation. Link-Feld: WhatsApp-Gruppe, zweiter Link: Website.

### Facebook
Intro (max. 101 Zeichen):
```
Evangelische Gemeinde auf Deutsch in Warschau. Gottesdienst jeden 2. und 4. Sonntag, 9:30 Uhr.
```
Info-Text:
```
Wir sind die deutschsprachige evangelisch-lutherische Gemeinde in Warschau. Bei uns feierst du Gottesdienst auf Deutsch und lernst Leute kennen.

Gottesdienst: jeden 2. und 4. Sonntag, 9:30 Uhr
Ort: Lutherisches Zentrum, ul. Miodowa 21, 2. Stock (Eingang über die ul. Leona Schillera)
Danach: Kaffee und Gespräche

Ob der Gottesdienst stattfindet und was sonst ansteht, steht zuerst in unserer WhatsApp-Gruppe: https://chat.whatsapp.com/DNeiA39J18v9kVa5ShSQM8
Mehr: https://warschau-evangelisch.de
```

### YouTube (Kanalbeschreibung)
```
Evangelisch in Warschau: die deutschsprachige evangelisch-lutherische Gemeinde in Warschau.

Hier findest du Predigten, Einblicke in unsere Gottesdienste und kurze Videos aus dem Gemeindeleben.

Gottesdienst auf Deutsch: jeden 2. und 4. Sonntag, 9:30 Uhr
Lutherisches Zentrum, ul. Miodowa 21, 2. Stock (Eingang über die ul. Leona Schillera), Warschau

Termine und Neuigkeiten zuerst in der WhatsApp-Gruppe: https://chat.whatsapp.com/DNeiA39J18v9kVa5ShSQM8
Website: https://warschau-evangelisch.de
```

### X (Bio, max. 160 Zeichen)
```
Evangelische Gemeinde auf Deutsch in Warschau ✝️ Gottesdienst jeden 2. + 4. Sonntag, 9:30 Uhr · ul. Miodowa 21. Komm, wie du bist.
```
Ort: Warschau. Website-Feld: WhatsApp-Gruppe.

### TikTok (Bio, max. 80 Zeichen)
```
Evangelisch auf Deutsch in Warschau ✝️ Gottesdienst 2. + 4. Sonntag, 9:30
```
Link-Feld (sobald freigeschaltet): WhatsApp-Gruppe.

## Posten

Auf jeder Plattform wird dasselbe gepostet: Reels als Reel/Short/Video, Feedbilder als Bildpost. Texte: `social/start/CAPTIONS.md` (Instagram-Fassung auch für TikTok, Facebook-Fassung auch für X gekürzt und YouTube).
