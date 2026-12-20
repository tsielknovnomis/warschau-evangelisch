# Die 10 Feedposts

Format 1080 × 1350 (4:5). Ein Feedpost alle 2 Wochen, montags 18:00 (Tag laut `PLAN.md`).
**Jeder Post bekommt ein eigenes, echtes Foto vom Drehtag** — kein Foto wiederholt sich.
**Captions** (Instagram + Facebook, fertig zum Kopieren): `CAPTIONS.md`.

**Ein Look, wechselnde Layouts** — gleiche Farben, Schriften, Lutherrose und Fußzeile, aber nie zwei gleiche Layouts nacheinander.

| # | Tag | Thema | Layout | Foto (Dreh-Briefing, Teil F) |
|---|---|---|---|---|
| 1 | 0 | Schön, dass du hier bist | Vollbild, Text auf dem Foto | F1 — Saal mit Menschen, von hinten |
| 2 | 14 | Neu in Warschau? | Fotoband oben | F11 — Straßenszene in der Nähe |
| 3 | 28 | WhatsApp-Gruppe | dunkel mit Foto-Fenster + QR | F5 — Hand mit Handy im Saal |
| 4 | 42 | Vertraute Lieder | Foto links, Text rechts | F3 — Gesangbuch und Liedblatt auf einem Stuhl |
| 5 | 56 | Wort für die Woche | Foto in der Mitte + Bibelvers | F9 — Altar mit brennenden Kerzen |
| 6 | 70 | Wusstest du? | Foto-Spalte links | F6 — Fassade Miodowa 21 |
| 7 | 84 | Danke für diesen Sonntag | Bilderrahmen | F2 — Kaffeetisch mit Menschen |
| 8 | 98 | Luther-Zitat | Foto-Spalte rechts | F7 — offene Bibel |
| 9 | 112 | Mitten in Warschau | Vollbild, nur Logo | F10 — Dreifaltigkeitskirche *(optional)* |
| 10 | 126 | Jeden 2. und 4. Sonntag | Foto vollflächig | F13 — leerer Saal, Blick zum Altar |

**Ersatz, falls ein Foto fehlt:** Post 2 → vorhandenes Warschau-Panorama · Post 5 → vorhandenes Altarfoto · Post 9 → vorhandenes Foto der Dreifaltigkeitskirche.

## Technik (Claude)

- Vorlage: `templates/foto-post.html?post=<Nr>` — Texte und Layouts stehen dort im Block `POSTS`.
- Fotos vom Drehtag liegen bearbeitet in `templates/fotos/F1.jpg` … `F15.jpg` (Auswahl und Farbkorrektur: Liste am Ende dieser Datei); neu rendern mit dem Befehl im `STYLEGUIDE.md`.
- **Fertige Feedbilder:** `start/feed/post-01.png` … `post-10.png`. **Fertige Stories:** `start/stories/story-01.png` … `story-06.png` (Vorlage `templates/story-foto.html?story=<Nr>`).
- Alte Vorschau mit Platzhaltern: `posts/vorschau/` (überholt).

**Festtags-Joker:** Liegt ein Post-Tag in den 2 Wochen vor Advent, Weihnachten oder Ostern, diesen Post durch einen Festtagsgruß aus `templates/feiertag.html` ersetzen (Text dann anpassen) und den ausgelassenen Post ans Ende schieben.

## Fotoquellen (Drehtag, `IMG_…` aus dem Rohmaterial)

F1 = 1505 (Foto) · F2 = 1627 (Video, 16 s) · F3 = 1496 (Video, 6 s) · F5 = 1604 (Foto) · F6 = 1633 (Foto) · F7 = 1507 (Video, 2 s) · F8 = 1542 (Video, 18 s) · F9 = 1594 (Foto) · F10 = vorhandenes Foto der Dreifaltigkeitskirche · F11 = 1557 (Foto) · F12 = 1589 (Video, 5 s) · F13 = 1612 (Video, 10 s) · F14 = 1591 (Video, 5 s) · F15 = 1490 (Video, 13 s).
Menschen sind nur von hinten oder als Hände zu sehen; Gruppenbild und Porträts werden erst mit Einverständnis verwendet.
