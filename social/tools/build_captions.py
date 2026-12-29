"""Build social/start/CAPTIONS.md: ready-to-paste captions (Instagram + Facebook) for all posts and reels.
Single source of truth for caption texts — edit CAPTIONS below, then run: python3 social/tools/build_captions.py"""
from pathlib import Path

WHATSAPP = "https://chat.whatsapp.com/DNeiA39J18v9kVa5ShSQM8"
SERVICE = "⛪ Gottesdienst jeden 2. und 4. Sonntag, 09:30 Uhr · ul. Miodowa 21 (2. Stock, Eingang über ul. Leona Schillera)"
TAGS_IG = "#Warschau #Warszawa #DeutscheInPolen #evangelisch #GottesdienstAufDeutsch #NeuInWarschau #Kirche"
TAGS_FB = "#Warschau #DeutscheInPolen #evangelisch"

# (key, title, schedule, text, show_whatsapp_line)
POSTS = [
    ("Post 1", "Schön, dass du hier bist", "Tag 0 · 1. Feedbild · Facebook: oben anpinnen",
     "Schön, dass du hier bist! 🕊️\nWir sind die deutschsprachige evangelisch-lutherische Gemeinde in Warschau. Bei uns feierst du Gottesdienst auf Deutsch und lernst Leute kennen.\nOb du seit Jahren in Warschau lebst oder gerade erst angekommen bist: Du musst niemanden kennen, um dazuzugehören.", True),
    ("Post 2", "Neu in Warschau?", "Tag 14 · 5. Feedbild",
     "Neu in Warschau? Du bist nicht allein. 🌍\nNeue Stadt, neue Sprache, alles fremd. Bei uns triffst du Menschen, die das selbst erlebt haben. Wir feiern Gottesdienst auf Deutsch, trinken danach zusammen Kaffee und helfen einander beim Ankommen.\nKomm einfach vorbei. Du musst niemanden kennen, um dazuzugehören.", True),
    ("Post 3", "WhatsApp-Gruppe", "Tag 11 · 4. Feedbild",
     "Wann ist der nächste Gottesdienst? 💬\nIn unserer WhatsApp-Gruppe erfährst du es immer zuerst. Dort stehen auch Änderungen und Einladungen. Tritt einfach bei und lies mit.", False),
    ("Post 4", "Lieder, die du kennst", "Tag 18 · 6. Feedbild",
     "Lieder, die du kennst. 🎶\nDie Gesangbücher liegen bereit. Du musst nichts mitbringen.\nUnd wer nicht singen mag, hört einfach zu.", True),
    ("Post 5", "Wort für die Woche", "Tag 28 · 8. Feedbild",
     "„Denn wo zwei oder drei versammelt sind in meinem Namen, da bin ich mitten unter ihnen.“ (Matthäus 18,20)\nDarum kommen wir zusammen: zum Singen, Hören und Beten. Danach gibt es Kaffee. Du bist herzlich eingeladen. 🕊️", True),
    ("Post 6", "Wusstest du?", "Tag 42 · 10. Feedbild",
     "Wusstest du? Deutschsprachige evangelische Gottesdienste gibt es in Warschau schon seit den 1980er Jahren. 📜\n2011 wurde unsere Gemeinde neu gegründet, seit 2015 sind wir ein eingetragener Verein unter dem Dach der Evangelisch-Augsburgischen Kirche in Polen.\nMehr über unsere Geschichte: warschau-evangelisch.de/geschichte", True),
    ("Post 7", "Danke für diesen Sonntag", "Tag 84 · 16. Feedbild",
     "Danke für diesen Sonntag! 🕊️\nErst Gottesdienst, dann lange beim Kaffee gesessen. Schön, dass ihr da wart! Nächstes Mal bist du vielleicht auch dabei.", True),
    ("Post 8", "Luther-Zitat", "Tag 56 · 12. Feedbild",
     "„Ein Christenmensch ist ein freier Herr über alle Dinge und niemand untertan. Ein Christenmensch ist ein dienstbarer Knecht aller Dinge und jedermann untertan.“ (Martin Luther, 1520)\nFrei und gerade deshalb für andere da. Zwei Sätze, die scheinbar nicht zusammenpassen, und doch das Herz evangelischen Glaubens beschreiben. Was denkst du darüber?", True),
    ("Post 9", "Mitten in Warschau", "Tag 98 · 18. Feedbild",
     "Mitten in Warschau steht die evangelische Dreifaltigkeitskirche (Kościół Świętej Trójcy) am pl. Małachowskiego, eines der Wahrzeichen der Evangelisch-Augsburgischen Kirche in Polen, zu der auch wir gehören. ⛪\nUnsere deutschsprachigen Gottesdienste feiern wir im Lutherischen Zentrum in der ul. Miodowa 21.", True),
    ("Post 10", "Jeden 2. und 4. Sonntag", "Tag 4 · 2. Feedbild",
     "Gottesdienst auf Deutsch: jeden 2. und 4. Sonntag um 09:30 Uhr. 🕘\nIm Lutherischen Zentrum, ul. Miodowa 21, 2. Stock. Den Eingang findest du auf der Rückseite, über die ul. Leona Schillera. Danach gibt es Kaffee und Gespräche. Komm einfach vorbei, so wie du bist.", True),
    ("Post 11", "Die Kerzen brennen schon", "Tag 35 · 9. Feedbild",
     "Sonntag, kurz vor halb zehn: Die Kerzen brennen schon. 🕯️\nDie Tür ist offen. Komm rein und such dir einen Platz.", True),
    ("Post 12", "Wir feiern Abendmahl", "Tag 70 · 14. Feedbild",
     "Wir feiern Abendmahl.\nEs gehört bei uns in der Regel zu jedem Gottesdienst dazu.", True),
    ("Post 13", "Wir singen zusammen", "Tag 49 · 11. Feedbild",
     "Wir singen zusammen. 🎶\nAuch wenn nicht jeder Ton sitzt. Die Lieder stehen im Gesangbuch, und das liegt bereit.", True),
    ("Post 14", "Sonntag in Warschau", "Tag 77 · 15. Feedbild",
     "Sonntag in Warschau. ☀️\nErst Gottesdienst, dann ein Spaziergang durch die Altstadt. Sie ist nicht weit vom Lutherischen Zentrum.", True),
    ("Post 15", "Es gibt Kuchen", "Tag 21 · 7. Feedbild",
     "Es gibt Kuchen. ☕\nNach dem Gottesdienst sitzen wir noch zusammen. Bleib gern dabei, auch beim ersten Besuch.", True),
    ("Post 16", "Hier ist ein Platz für dich frei", "Tag 63 · 13. Feedbild",
     "Hier ist ein Platz für dich frei.\nDu musst dich nicht anmelden. Komm einfach um 09:30 Uhr vorbei.", True),
    ("Post 17", "Wort für die Woche: Psalm 119,105", "Tag 91 · 17. Feedbild",
     "„Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Wege.“ (Psalm 119,105) 🕯️\nEine gute Woche euch allen.", True),
    ("Post 18", "Der Eingang ist hinten", "Tag 7 · 3. Feedbild",
     "Der Eingang ist hinten. 📍\nVon der ul. Miodowa gehst du um das Haus herum in die ul. Leona Schillera. Dort ist die Tür, dann geht es in den 2. Stock.\nSpeicher dir den Plan für deinen ersten Besuch.", True),
]

REELS = [
    ("Reel 1", "Wir sind da", "Tag 2",
     "Wusstest du, dass es mitten in Warschau Gottesdienst auf Deutsch gibt? 🕊️\nWir sind eine kleine, offene evangelische Gemeinde und freuen uns über jedes neue Gesicht.", True),
    ("Reel 2", "Der Weg zu uns", "Tag 5",
     "So findest du zu uns 📍\nDer Eingang zum Lutherischen Zentrum liegt auf der Rückseite, über die ul. Leona Schillera. Dann in den 2. Stock, in den Synodalsaal.\nSpeicher dir das Video für deinen ersten Besuch. Karte und Anfahrt: warschau-evangelisch.de/anfahrt", True),
    ("Reel 3", "Dein erster Gottesdienst", "Tag 9",
     "So läuft dein erster Gottesdienst bei uns ab. 🕊️\nKeine Anmeldung, kein Dresscode, kein Vorwissen nötig. Komm einfach, so wie du bist.", True),
    ("Reel 4", "Unser Pfarrer", "Tag 12",
     "Darf ich vorstellen: Adam Bujok, unser Pfarrer. 🙌\nEr feiert mit uns die Gottesdienste und ist für dich da. Am Sonntag kannst du ihn persönlich kennenlernen.", True),
    ("Reel 5", "Das Beste kommt danach", "Tag 17",
     "Das Beste kommt danach. ☕\nNach jedem Gottesdienst bleiben wir noch bei Kaffee und Gesprächen zusammen. Gerade wenn du neu in Warschau bist: Hier findest du Anschluss.", True),
    ("Reel 6", "Was die Lutherrose bedeutet", "Tag 24",
     "Kreuz, Herz, Rose, Himmel, Ring: was die Lutherrose bedeutet. 🌹\nMartin Luther hat sein Siegel 1530 selbst erklärt. Bis heute ist es das Zeichen evangelisch-lutherischer Kirchen und unser Logo.", True),
    ("Reel 7", "Ein Satz aus der Predigt", "Tag 31",
     "Ein Gedanke aus unserer Predigt zum Mitnehmen. 🕊️\nWenn du mehr hören willst: Bei uns wird in jedem Gottesdienst auf Deutsch gepredigt.", True),
    ("Reel 8", "Warum ich herkomme", "Tag 38",
     "Warum kommst du hierher? Drei Antworten aus unserer Gemeinde. 💛\nUnd was wäre deine? Vielleicht findest du sie am Sonntag.", True),
    ("Reel 9", "Unser Vorstand", "Tag 45",
     "Das ist unser Vorstand: Jürgen, Jens und Simon. 👋\nSie kümmern sich darum, dass bei uns Gottesdienst, Gemeinschaft und vieles mehr möglich sind. Sprich sie am Sonntag gern an.", True),
    ("Reel 10", "Muss ich glauben, um zu kommen?", "Tag 52",
     "Muss ich glauben, um zu kommen? Nein. 🕊️\nFragen, Zweifel und Neugier sind bei uns willkommen. Du musst niemanden kennen und nichts mitbringen.", True),
    ("Reel 11", "Sonntagmorgen in 20 Sekunden", "Tag 59",
     "Ein Sonntagmorgen bei uns in 20 Sekunden. 🕊️\nKerzen, Lieder, Kaffee und Menschen, die sich freuen, dass du da bist.", True),
    ("Reel 12", "Bevor du kommst", "Tag 66",
     "Bevor du kommst … ☕\nStühle, Kerzen, Kaffee: An jedem Gottesdienst-Sonntag bereiten Menschen aus unserer Gemeinde alles vor, damit du einfach ankommen kannst. Danke an alle, die mit anpacken! 💛", True),
    ("Reel 13", "Ein Wort, das dir in Warschau hilft", "Tag 73",
     "Dziękuję: das Wort, das du in Warschau jeden Tag brauchst. 🇵🇱\nUnd das wir sonntags auf Deutsch sagen: Danke für diese Woche, danke für die Menschen um uns, danke, Gott.\nWelches polnische Wort hat dir am Anfang am meisten geholfen?", True),
    ("Reel 14", "Advent bei uns", "Joker: nur im Advent",
     "Advent bei uns. 🕯️\nKerzen, vertraute Lieder und die Vorfreude auf Weihnachten. Feier die Adventszeit mit uns auf Deutsch, mitten in Warschau. Bring gern jemanden mit!", True),
]

# Short versions for X (280 characters, a link counts as 23). Keys in X_PLAIN get no service/WhatsApp ending.
X = {
    "Post 1": "Schön, dass du hier bist! 🕊️ Wir sind die deutschsprachige evangelische Gemeinde in Warschau. Du musst niemanden kennen, um dazuzugehören.",
    "Post 2": "Neu in Warschau? Du bist nicht allein. 🌍 Bei uns triffst du Menschen, die das selbst erlebt haben. Komm einfach vorbei.",
    "Post 3": "Wann ist der nächste Gottesdienst? 💬 In unserer WhatsApp-Gruppe erfährst du es immer zuerst.",
    "Post 4": "Lieder, die du kennst. 🎶 Die Gesangbücher liegen bereit. Und wer nicht singen mag, hört einfach zu.",
    "Post 5": "„Denn wo zwei oder drei versammelt sind in meinem Namen, da bin ich mitten unter ihnen.“ (Matthäus 18,20) Du bist herzlich eingeladen. 🕊️",
    "Post 6": "Wusstest du? Gottesdienste auf Deutsch gibt es in Warschau schon seit den 1980er Jahren. 📜 Mehr: warschau-evangelisch.de/geschichte",
    "Post 7": "Danke für diesen Sonntag! 🕊️ Erst Gottesdienst, dann lange beim Kaffee gesessen. Nächstes Mal bist du vielleicht auch dabei.",
    "Post 8": "„Ein Christenmensch ist ein freier Herr über alle Dinge und niemand untertan. Ein Christenmensch ist ein dienstbarer Knecht aller Dinge und jedermann untertan.“ (Martin Luther, 1520)\n\nWas denkst du darüber?\n\n#Luther #evangelisch #Warschau",
    "Post 9": "Mitten in Warschau steht die evangelische Dreifaltigkeitskirche. ⛪ Unsere Gottesdienste auf Deutsch feiern wir im Lutherischen Zentrum.",
    "Post 10": "Gottesdienst auf Deutsch in Warschau. 🕘 Der Eingang ist auf der Rückseite, über die ul. Leona Schillera. Danach gibt es Kaffee.",
    "Post 11": "Sonntag, kurz vor halb zehn: Die Kerzen brennen schon. 🕯️ Die Tür ist offen. Komm rein und such dir einen Platz.",
    "Post 12": "Wir feiern Abendmahl. Es gehört bei uns in der Regel zu jedem Gottesdienst dazu.",
    "Post 13": "Wir singen zusammen. 🎶 Auch wenn nicht jeder Ton sitzt. Das Gesangbuch liegt bereit.",
    "Post 14": "Sonntag in Warschau. ☀️ Erst Gottesdienst, dann ein Spaziergang durch die Altstadt.",
    "Post 15": "Es gibt Kuchen. ☕ Nach dem Gottesdienst sitzen wir noch zusammen. Bleib gern dabei, auch beim ersten Besuch.",
    "Post 16": "Hier ist ein Platz für dich frei. Du musst dich nicht anmelden. Komm einfach vorbei.",
    "Post 17": "„Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Wege.“ (Psalm 119,105) 🕯️ Eine gute Woche euch allen.",
    "Post 18": "Der Eingang ist hinten. 📍 Von der ul. Miodowa um das Haus herum in die ul. Leona Schillera, dann in den 2. Stock.",
    "Reel 1": "Wusstest du, dass es mitten in Warschau Gottesdienst auf Deutsch gibt? 🕊️ Wir freuen uns über jedes neue Gesicht.",
    "Reel 2": "So findest du zu uns. 📍 Der Eingang liegt auf der Rückseite, über die ul. Leona Schillera. Dann in den 2. Stock.",
    "Reel 3": "So läuft dein erster Gottesdienst bei uns ab. 🕊️ Du musst dich nicht anmelden. Komm einfach, so wie du bist.",
    "Reel 4": "Darf ich vorstellen: Adam Bujok, unser Pfarrer. 🙌 Am Sonntag kannst du ihn persönlich kennenlernen.",
    "Reel 5": "Das Beste kommt danach. ☕ Nach jedem Gottesdienst bleiben wir bei Kaffee und Gesprächen zusammen.",
    "Reel 6": "Kreuz, Herz, Rose, Himmel, Ring: was die Lutherrose bedeutet. 🌹 Martin Luther hat sein Siegel 1530 selbst erklärt.",
    "Reel 7": "Ein Gedanke aus unserer Predigt zum Mitnehmen. 🕊️",
    "Reel 8": "Warum kommst du hierher? Drei Antworten aus unserer Gemeinde. 💛 Und was wäre deine?",
    "Reel 9": "Das ist unser Vorstand: Jürgen, Jens und Simon. 👋 Sprich sie am Sonntag gern an.",
    "Reel 10": "Muss ich glauben, um zu kommen? Nein. 🕊️ Fragen, Zweifel und Neugier sind bei uns willkommen.",
    "Reel 11": "Ein Sonntagmorgen bei uns in 20 Sekunden. 🕊️ Kerzen, Lieder, Kaffee und Menschen, die sich freuen, dass du da bist.",
    "Reel 12": "Bevor du kommst, ist schon einiges passiert. ☕ Danke an alle, die an jedem Gottesdienst-Sonntag mit anpacken! 💛",
    "Reel 13": "Dziękuję: das Wort, das du in Warschau jeden Tag brauchst. 🇵🇱 Sonntags sagen wir es auf Deutsch: Danke. Welches polnische Wort hat dir geholfen?",
    "Reel 14": "Advent bei uns. 🕯️ Kerzen, vertraute Lieder und die Vorfreude auf Weihnachten. Bring gern jemanden mit!",
}
X_PLAIN = {"Post 8"}
X_END = f"⛪ Jeden 2. und 4. Sonntag, 09:30 Uhr, ul. Miodowa 21\n💬 WhatsApp-Gruppe: {WHATSAPP}\n\n#Warschau #evangelisch"

# Video titles for YouTube Shorts (reels only)
YT_TITLE = {
    "Reel 1": "Gottesdienst auf Deutsch in Warschau", "Reel 2": "So findest du zu uns: der Weg zum Eingang",
    "Reel 3": "Dein erster Gottesdienst bei uns", "Reel 4": "Unser Pfarrer Adam Bujok",
    "Reel 5": "Nach dem Gottesdienst: Kaffee und Gespräche", "Reel 6": "Was die Lutherrose bedeutet",
    "Reel 7": "Ein Satz aus der Predigt", "Reel 8": "Warum ich herkomme", "Reel 9": "Unser Vorstand stellt sich vor",
    "Reel 10": "Muss ich glauben, um zu kommen?", "Reel 11": "Sonntagmorgen in 20 Sekunden", "Reel 12": "Bevor du kommst",
    "Reel 13": "Dziękuję: ein Wort, das dir in Warschau hilft", "Reel 14": "Advent bei uns",
}


def x_caption(key: str) -> str:
    return X[key] if key in X_PLAIN else f"{X[key]}\n\n{X_END}"


def x_len(s: str) -> int:
    """Length the way X counts it: links 23, emoji and other wide characters 2."""
    import re
    s = re.sub(r"https?://\S+|\b[\w-]+\.de(/\S*)?", "x" * 23, s)
    return sum(1 if ord(c) < 0x1100 or 0x2000 <= ord(c) <= 0x206F else 2 for c in s)


def caption(text: str, whatsapp_line: bool, fb: bool) -> str:
    link = WHATSAPP if fb else "Link im Profil"
    end = [SERVICE]
    if whatsapp_line:
        end.append(f"💬 Ob er stattfindet und was sonst ansteht, erfährst du zuerst in unserer WhatsApp-Gruppe → {link}")
    else:
        end.append(f"👉 Zur WhatsApp-Gruppe: {link}")
    return f"{text}\n\n" + "\n".join(end) + f"\n\n{TAGS_FB if fb else TAGS_IG}"


def section(items) -> list[str]:
    out = []
    for key, title, when, text, wa in items:
        out += [f"## {key}: {title}", f"*{when}*", "", "**Instagram:**", "```",
                caption(text, wa, fb=False), "```", "", "**Facebook:**", "```",
                caption(text, wa, fb=True), "```", ""]
        if key in YT_TITLE:
            out += ["**YouTube:** Titel `" + YT_TITLE[key] + "`, Beschreibung wie Facebook.", ""]
        out += ["**X:**", "```", x_caption(key), "```", "", "---", ""]
    return out


lines = ["# Captions, fertig zum Kopieren", "",
         "Für jeden Post und jedes Reel: je eine Fassung für **Instagram** (auch TikTok), **Facebook** (auch YouTube) und **X**.",
         "In der Meta Business Suite: **„Für jede Plattform anpassen“** wählen und die passende Fassung einfügen.",
         "", "# Feedposts", ""] + section(sorted(POSTS, key=lambda p: int(p[2].split()[1]))) + ["# Reels", ""] + section(REELS)
Path(__file__).resolve().parent.parent.joinpath("start", "CAPTIONS.md").write_text("\n".join(lines), encoding="utf-8")
for _k in X:
    assert x_len(x_caption(_k)) <= 280, (_k, x_len(x_caption(_k)))
print("CAPTIONS.md:", len(POSTS), "posts,", len(REELS), "reels")
