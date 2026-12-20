# Die 18 Feedposts

Format 1080 × 1350 (4:5). Zwei Feedbilder pro Woche (Montag und Freitag, 18:00), bis sechs online sind, danach eins pro Woche montags (Tag laut `PLAN.md`).
**Jeder Post bekommt ein eigenes, echtes Foto vom Drehtag** — kein Foto wiederholt sich.
**Captions** (Instagram + Facebook, fertig zum Kopieren): `CAPTIONS.md`.

**Ein Look, wechselnde Layouts** — gleiche Farben, Schriften, Lutherrose und Fußzeile, aber nie zwei gleiche Layouts nacheinander.

| Reihenfolge | Tag | Datei | Thema | Layout | Foto |
|---|---|---|---|---|---|
| 1 | 0 | `post-01.png` | Schön, dass du hier bist | Vollbild, Text auf dem Foto | F1 — Saal mit Menschen, von hinten |
| 2 | 4 | `post-10.png` | Jeden 2. und 4. Sonntag | Vollbild, Text auf dem Foto | F13 — Gottesdienst im Saal, von hinten |
| 3 | 7 | `post-18.png` | Der Eingang ist hinten | Lageplan oben | F37 — Lageplan mit Weg |
| 4 | 11 | `post-03.png` | Wann ist der nächste Gottesdienst? | dunkel mit Foto-Fenster + QR | F5 — Gottesdienst, Blick zum Altar |
| 5 | 14 | `post-02.png` | Neu in Warschau? | Fotoband oben | F11 — Straßenszene in der Nähe |
| 6 | 18 | `post-04.png` | Lieder, die du kennst | Fotoband oben, groß | F29 — aufgeschlagenes Gesangbuch |
| 7 | 21 | `post-15.png` | Es gibt Kuchen | Fotoband oben, groß | F34 — Kuchen wird angeschnitten |
| 8 | 28 | `post-05.png` | Wort für die Woche (Matthäus 18,20) | Foto in der Mitte + Bibelvers | F9 — Altar mit brennenden Kerzen |
| 9 | 35 | `post-11.png` | Die Kerzen brennen schon | dunkel mit Foto-Fenster | F30 — Kerze wird angezündet |
| 10 | 42 | `post-06.png` | Wusstest du? | Fotoband oben | F6 — Fassade Miodowa 21 |
| 11 | 49 | `post-13.png` | Wir singen zusammen | Bilderrahmen | F32 — Gemeinde steht und singt |
| 12 | 56 | `post-08.png` | Luther-Zitat | Foto-Spalte rechts | F7 — offene Bibel |
| 13 | 63 | `post-16.png` | Hier ist ein Platz für dich frei | Foto-Spalte rechts | F35 — Stuhlreihen im Saal |
| 14 | 70 | `post-12.png` | Wir feiern Abendmahl | Fotoband oben, groß | F31 — Bibel, Abendmahlsschale, Kerze |
| 15 | 77 | `post-14.png` | Sonntag in Warschau | Vollbild, Text auf dem Foto | F33 — Gasse in der Altstadt |
| 16 | 84 | `post-07.png` | Danke für diesen Sonntag | Bilderrahmen | F2 — Kaffeetisch mit Menschen |
| 17 | 91 | `post-17.png` | Wort für die Woche (Psalm 119,105) | Foto in der Mitte + Bibelvers | F36 — Kreuz, Bibel, Kerze |
| 18 | 98 | `post-09.png` | Mitten in Warschau | Vollbild, nur Logo | F10 — Dreifaltigkeitskirche |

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
