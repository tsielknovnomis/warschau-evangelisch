# PROJECT_STATE — warschau-evangelisch

**Status (30.07.2026):** 🎉 **LIVE auf https://warschau-evangelisch.de!** Go-Live komplett: Domain bei INWX, DNS von Simon gesetzt, Website auf Simons Netlify-Site (Auto-Deploy aus github.com/tsielknovnomis/warschau-evangelisch — jeder Push auf `main` geht live), Mail via ImprovMX. Vollständig verifiziert (SSL, Redirects, Canonicals, MX/SPF, Admin-Schutz). Alte Preview-Site leitet per 301 auf die echte Domain um.

- Live: https://warschau-evangelisch.de · Admin: `/admin` (Team-Passwort)
- Restarbeiten: Mail-Praxistest + „Senden als" + DKIM; alte Postfächer sichern (vor 08.08.!); echte Termine/News eintragen

## In Progress
- **Social-Media-Start (Instagram + Facebook)** — alles vorbereitet in `social/start/` (10 Feedposts mit Foto-Platzhaltern, 13 Reels + Advents-Joker, Captions IG/FB, Briefings, Setup). **Wartet auf Material vom Drehtag** (Videos, 11 Fotos, Predigt-Ton, Fakten-Antworten) und Simons Voice-Overs. Danach: Sprechtexte 2/3/5/12 finalisieren, Reels schneiden, Posts rendern (`templates/fotos/F1–F11.jpg`), Planungsliste für die Meta Business Suite.
- **Simon (Admin-Passwort):** nach dem Deploy im Tab „Info-Leiste“ beim Vollversammlungs-Text das handgeschriebene „(→ Aktuelles)“ löschen und unter „Verlinken auf“ den Beitrag wählen.
- **Simon (Admin-Passwort) muss im Panel noch:** alten „Sommerpause"-Beitrag löschen, 11.10. auf „Gottesdienst mit Jürgen Wandel" umbenennen, künftige Ausfälle per „Fällt aus" markieren.
- **Mail-Restarbeiten** (OPEN_ITEMS Punkt 11): realer Zustelltest an vorstand@/info@/pfarrer@, „Senden als" in Gmail (SMTP smtp.improvmx.com:587), DKIM-TXT aus dem ImprovMX-Dashboard bei INWX eintragen.

## Hinweis (kein akuter Handlungsbedarf)
- Die technischen Zugänge (Netlify-Site inkl. ADMIN_PASSWORD + Blobs-Daten, GitHub-Repo tsielknovnomis/warschau-evangelisch, Domain bei INWX, ImprovMX) laufen über Simons Accounts — Simon ist im Vorstand, das ist so gewollt. Nur das Admin-Passwort kennt aktuell allein Simon; ggf. im Team teilen.

## Next Up
- ⚠️ **Vor dem 08.08.:** alte Postfächer sichern (Simon — Hosting-Ende!)
- Team trägt echte Termine/News im Admin-Panel ein (OPEN_ITEMS Punkt 8 — aktuell Platzhalter auf der LIVE-Seite!)
- Google Business Profile + Search Console (OPEN_ITEMS Punkt 12)
- Admin-Passwort final rotieren, falls Simon das Interims-Passwort übernommen hat (Punkt 7)

## Known Issues
- Keine offenen technischen Bugs. Offene **Fakten** (Pfarrer, USt-IdNr., Datenschutz-Schlussprüfung) in OPEN_ITEMS Punkte 3–5.

## Recent Decisions
- **12.11.** Vorstands-Feedback (Simon, docx „relaunch_3“): Impressum nach polnischem Recht gekürzt (kein § 5 DDG/MStV, keine Haftungsabschnitte, nur info@); E-Mail-Adressen überall nur als „info [klammeraffe] warschau [minus] evangelisch [punkt] de“ (echte Adresse weder im HTML noch im JS, Klick öffnet trotzdem das Mailprogramm; JSON-LD ohne E-Mail); KRS-Nummer verlinkt auf den Registereintrag; eigener Leisten-Text kann im Admin auf einen Aktuelles-Beitrag verlinken („(→ weitere Infos)“)
- **29.09.** „Immer aktuell": ISR stündlich + Client-Uhr-Absicherung; Ausfälle sichtbar (durchgestrichen, „Entfällt"); ohne Termin neutraler Hinweis, „Sommerpause" nur Juni–August; News/Leisten-Text mit „Anzeigen bis", Anpinnen ohne Datum max. 30 Tage; Warnungen im Admin. Spec: `docs/superpowers/specs/2026-09-29-always-current-design.md`
- **23.07.** Vorstands-Notizen (docx) komplett umgesetzt: Du-Form final; Mt 11,28 im Hero unten rechts (ohne Ortszeile, höher positioniert); alle Bibelstellen zu bibleserver.com verlinkt; Zitate rechtsbündig (Goldbalken rechts); neue Texte der „Geistliche Heimat"-Sektion inkl. „Gelebtes Kirchenjahr"; /glauben visuell aufgewertet (dunkles Zitat-Band, Weg-Stationen); scharfes Hero-Bild mit linksverankertem Crop (Kreuz stabil bei ~67–72 %)
- **23.07.** Admin: Termin-Vorlagen als Dropdown (Liste + Formular, `?vorlage=`), Einladungstext in 4 Varianten (WhatsApp/E-Mail × Du/Sie; E-Mail nach Vorbild der echten Gemeinde-Mails)
- **23.07.** WhatsApp-Gruppe + Instagram (@warschau.evangelisch) verlinkt; WhatsApp-QR auf Startseite + /gottesdienste
- **17.07.** Vorstand: Bankdaten bestätigt; Simon von Kleist presserechtlich Verantwortlicher; Spenden-QR (poln. ZBP-Format) in Spendenkonto-Karte; Abendmahl ohne Checkbox, Texte „meist mit Heiligem Abendmahl"; flache URLs (/glauben, /verein, /beitritt, /satzung, /geschichte); „Glaube" als eigener Nav-Punkt
- **10.07.** **Supabase → Netlify Blobs** (0 €/Monat, Supabase-Projekt gelöscht); Team-Passwort-Auth (HMAC-signierte Cookies, `lib/auth.ts`); jede Mutation prüft `isAdmin()`
- **Anfang Juli** Admin-Dashboard mit Tabs + Suche + Monatsgruppen (skaliert für viele Einträge); SSR-sichtbare Reveals (Progressive Enhancement) nach Bug-Report des Vorstands; SEO-Paket (OG-Image, Apple-Icon, Twitter-Cards, Canonicals)

## Recently Done
- **29.12.** Reels 4, 12, 13: Stimme von Moritz eingebaut (Adobe Enhance, gleiche Lautstärke), Schnitte ans Sprechtempo angepasst. 13 Reels fertig; Reel 14 (Advent) hat weiter die Platzhalter-Stimme. Captions je Plattform inkl. X-Kurzfassungen und YouTube-Titeln (`social/tools/build_captions.py`). Einmalige Weihnachtsbeiträge 2026 entfernt.
- **29.12.** Social: Übergabe-Ordner für das Einrichten am Handy gebaut (lokal in `~/Downloads/EvangelischInWarschau-Start/`, erzeugt von `social/work/paket.py`, nicht im Repo); Liste der Instagram-Konten zum Folgen in `social/profile/FOLGEN.md`. Start geplant für Mo 4.1.2027. Reel 4, 12, 13, 14 warten weiter auf die Stimme.
- **20.12.** Social, Posting-Plan neu (`social/start/PLAN.md`): zwei Feedbilder pro Woche bis sechs online sind, dann eins pro Woche; die ersten vier Reels zu zweit pro Woche, dann eins pro Woche. 18 Feedbilder in fester Reihenfolge. Roll-up und Wegweiser einzeln zum Absegnen in `social/druck/zum-absegnen/`. Einverständnis aller gezeigten Personen liegt vor. Offen: Moritz spricht die Texte für Reel 4, 12, 13, 14 ein; Druckdateien nach Freigabe und Maßen.
- **20.12.** Social, Runde 3: Roll-up mit Altarfoto nah, QR-Code (WhatsApp-Gruppe) in der Ecke mit seitlicher Beschriftung; Feedbild 4 mit neuem Foto, 8 weitere Feedbilder zur Auswahl (`post-11` … `post-18`, Captions in `CAPTIONS.md`); Highlight Anfahrt mit animiertem Lageplan (`social/start/stories/anfahrt-1b-weg.mp4`, Quelle `social/reels/src/RouteStory.tsx`).
- **20.12.** Social: 10 Feedbilder (`social/start/feed/`), 7 Story-Highlights mit Titelbildern und 29 Stories (`social/start/highlights/`, `social/start/stories/`, Übersicht `social/start/HIGHLIGHTS.md`) mit echten, bearbeiteten Fotos vom Drehtag aus den vorhandenen Vorlagen; Profilbild, Banner (YouTube, X, Facebook) und Beschreibungen für Instagram, Facebook, YouTube, X, TikTok in `social/profile/`; Entwurf für neues Roll-up-Plakat (QR führt in die WhatsApp-Gruppe) und Wegweiser mit Pfeil nach links in `social/druck/` — hell/dunkel, Bild (5 Alternativen in `plakat-bild-alternativen.png`) und Maße noch offen, Druckdateien folgen.
- **20.12.** Reels: 14 Instagram-Reels als Remotion-Projekt in `social/reels/` (eine Vorlage, je Reel eine Datei in `data/`; Rohmaterial, Ton und fertige Videos liegen nur lokal, nicht im Repo). 10 fertig, bei 4, 12, 13, 14 fehlt noch Simons Stimme (Platzhalter). Sprachaufnahmen über Adobe Podcast Enhance, alle Reels auf rund −16,5 LUFS. Die Website ist davon nicht berührt (`social/` ist aus Lint und Typecheck ausgenommen)
- **14.12.** Simons Feedback (WhatsApp 07.12.): Termine auf /gottesdienste aufklappbar (Beschreibung aus dem Admin, Ort, Anfahrt-Link — die Beschreibung wurde bisher nirgends öffentlich gezeigt); Mt 18,20 bricht nach dem Komma um; neue Beitrittserklärung (Stand 21.11.2026, BNP-Konto statt altem PEKAO-Konto, ohne angehängte Satzung → Link zur Satzung auf /beitritt)
- **29.09.** „Immer aktuell" live: ISR stündlich + Client-Uhr, Ausfälle, Ablaufdaten, Admin-Warnungen; Fix: „Über uns"-Dropdown verursachte horizontales Scrollen bei ~1024 px
- Social-Media-Paket in `social/` (302 ausgearbeitete Content-Ideen als Excel, Bios, Profilbilder, Gruppenbeschreibungen)
- Simon-Anleitung als Word-Dokument (Netlify + Domain-Alternativen-Vergleich + Mail-Setup)
- Projekt aufgeräumt: README ergänzt, tote Exporte + deno.lock entfernt, PROJECT_STATE/OPEN_ITEMS aktualisiert

## Doku-Wegweiser
- **OPEN_ITEMS.md** — selbsterklärendes Übergabe-Dokument: alle offenen Punkte + kompletter Go-Live-Plan
- **README.md** — Einstieg für Entwickler (Setup, Struktur, Deploy)
- **CLAUDE.md** — Konventionen für KI-Sessions · **SPEC.md** — ursprüngliche Bauvorlage (30.06.)
- **scraped/** — Archiv der Alt-Website (Referenz) · **social/** — Social-Media-Paket
- **docs/superpowers/** — historische Specs & Pläne aus der Bauphase
