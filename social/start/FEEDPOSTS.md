# Die 10 Feedposts

Format 1080 × 1350 (4:5). Ein Feedpost alle 2 Wochen, montags 18:00 (Tag laut `PLAN.md`).
**Jeder Post bekommt ein eigenes, echtes Foto vom Drehtag** — kein Foto wiederholt sich.
**Captions** (Instagram + Facebook, fertig zum Kopieren): `CAPTIONS.md`.

**Ein Look, wechselnde Layouts** — gleiche Farben, Schriften, Lutherrose und Fußzeile, aber nie zwei gleiche Layouts nacheinander.

| # | Tag | Thema | Layout | Foto (Dreh-Briefing, Teil F) |
|---|---|---|---|---|
| 1 | 0 | Schön, dass du hier bist | Vollbild, Text auf dem Foto | F1 — Saal mit Menschen, von hinten |
| 2 | 14 | Neu in Warschau? | Fotoband oben | F11 — Straßenszene in der Nähe |
| 3 | 28 | Wann ist der nächste Gottesdienst? | dunkel mit Foto-Fenster + QR | F5 — Gottesdienst, Blick von hinten zum Altar |
| 4 | 42 | Lieder, die du kennst | Fotoband oben, groß | F29 — aufgeschlagenes Gesangbuch |
| 5 | 56 | Wort für die Woche | Foto in der Mitte + Bibelvers | F9 — Altar mit brennenden Kerzen |
| 6 | 70 | Wusstest du? | Foto-Spalte links | F6 — Fassade Miodowa 21 |
| 7 | 84 | Danke für diesen Sonntag | Bilderrahmen | F2 — Kaffeetisch mit Menschen |
| 8 | 98 | Luther-Zitat | Foto-Spalte rechts | F7 — offene Bibel |
| 9 | 112 | Mitten in Warschau | Vollbild, nur Logo | F10 — Dreifaltigkeitskirche *(optional)* |
| 10 | 126 | Jeden 2. und 4. Sonntag | Foto vollflächig | F13 — Gottesdienst im Saal, von hinten |

### Weitere Feedbilder zur Auswahl (noch ohne festen Tag)

| # | Thema | Layout | Foto |
|---|---|---|---|
| 11 | Die Kerzen brennen schon | dunkel mit Foto-Fenster | F30 — Kerze wird angezündet |
| 12 | Wir feiern Abendmahl | Fotoband oben, groß | F31 — Bibel, Abendmahlsschale, Kerze |
| 13 | Wir singen zusammen | Bilderrahmen | F32 — Gemeinde steht und singt |
| 14 | Sonntag in Warschau | Vollbild, Text auf dem Foto | F33 — Gasse in der Altstadt |
| 15 | Es gibt Kuchen | Fotoband oben, groß | F34 — Kuchen wird angeschnitten |
| 16 | Hier ist ein Platz für dich frei | Foto-Spalte rechts | F35 — Stuhlreihen im Saal |
| 17 | Wort für die Woche (Psalm 119,105) | Foto in der Mitte + Bibelvers | F36 — Kreuz, Bibel, Kerze |
| 18 | Der Eingang ist hinten | Lageplan oben | F37 — Lageplan mit Weg (aus `reels/src/RouteStory.tsx`) |

**Ersatz, falls ein Foto fehlt:** Post 2 → vorhandenes Warschau-Panorama · Post 5 → vorhandenes Altarfoto · Post 9 → vorhandenes Foto der Dreifaltigkeitskirche.

## Technik (Claude)

- Vorlage: `templates/foto-post.html?post=<Nr>` — Texte und Layouts stehen dort im Block `POSTS`.
- Fotos vom Drehtag liegen bearbeitet in `templates/fotos/F1.jpg` … `F15.jpg` (Auswahl und Farbkorrektur: Liste am Ende dieser Datei); neu rendern mit dem Befehl im `STYLEGUIDE.md`.
- **Fertige Feedbilder:** `start/feed/post-01.png` … `post-10.png`. **Fertige Stories:** `start/stories/` nach Highlights sortiert, siehe `HIGHLIGHTS.md`.
- Alte Vorschau mit Platzhaltern: `posts/vorschau/` (überholt).

**Festtags-Joker:** Liegt ein Post-Tag in den 2 Wochen vor Advent, Weihnachten oder Ostern, diesen Post durch einen Festtagsgruß aus `templates/feiertag.html` ersetzen (Text dann anpassen) und den ausgelassenen Post ans Ende schieben.

## Fotoquellen (Drehtag, `IMG_…` aus dem Rohmaterial)

F1 = 1505 (Foto) · F2 = 1627 (Video) · F5 = 1621 · F6 = 1633 (Foto) · F7 = 1507 · F8 = 1542 · F9 = 1594 (Foto) · F10 = vorhandenes Foto der Dreifaltigkeitskirche · F11 = 1557 (Foto) · F12 = 1589 · F13 = 1622 · F14 = 1591 · F15 = 1490 · F16 = 1503 · F17 = 1620 · F18 = 1502 · F19 = 1509 · F20 = 1499 · F21 = 1495 · F22 = 1495 · F23 = 1610 · F24 = 1619 · F25 = 1631 (Foto) · F26 = 1608 · F27 = 1543 · F28 = 1601 (Foto) · F29 = 1609 · F30 = 1588 · F31 = 1591 · F32 = 1620 · F33 = 1549 · F34 = 1514 · F35 = 1486 · F36 = 1589 · F37 = Lageplan (kein Foto). Ohne Zusatz: Standbild aus dem Video.
In den Feedbildern sind Menschen nur von hinten oder als Hände zu sehen. Pfarrer und Vorstand kommen nur in den Stories vor (siehe `HIGHLIGHTS.md`).
