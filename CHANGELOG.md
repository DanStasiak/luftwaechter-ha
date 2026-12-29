# Changelog

## 0.32.5
- Security: the airing time shown on the button is used only if it really is a number.
- DE: Sicherheit: Die Lüftungszeit auf dem Knopf wird nur noch verwendet, wenn sie wirklich eine Zahl ist.

## 0.32.4
- The small dashboard card speaks your language, or the one you set with `language`, even if Home Assistant itself runs in the other one.
- The small card no longer says All good when a value is too high. It names the value, as the big card does.
- DE: Die kleine Dashboard-Karte spricht deine Sprache oder die mit `language` eingestellte, auch wenn Home Assistant selbst in der anderen läuft.
- DE: Die kleine Karte sagt nicht mehr Alles in Ordnung, wenn ein Wert zu hoch ist. Sie nennt den Wert, so wie die große Karte.

## 0.32.3
- **A fifth guardian:** [Stromwächter](https://github.com/DanStasiak/stromwaechter) notices when electricity is lost without anybody seeing it: battery, solar system, freezers and the use at night. If it is installed, the bar at the top takes you there. The help knows it too.
- DE: **Ein fünfter Wächter:** [Stromwächter](https://github.com/DanStasiak/stromwaechter) merkt, wenn unbemerkt Strom verloren geht: Batterie, Solaranlage, Gefrierschränke und der Verbrauch in der Nacht. Ist er installiert, bringt dich die Leiste oben zu ihm. Auch die Hilfe kennt ihn.

## 0.32.2
- **A fourth guardian:** [Spawächter](https://github.com/DanStasiak/spawaechter) looks after the hot tub. If it is installed, the bar at the top takes you there. The help knows it too.
- DE: **Ein vierter Wächter:** [Spawächter](https://github.com/DanStasiak/spawaechter) kümmert sich um den Whirlpool. Ist er installiert, bringt dich die Leiste oben zu ihm. Auch die Hilfe kennt ihn.

## 0.32.1
- The help explains how to replace old dashboard cards with ours, step by step: what to replace, what to keep and how to do it without losing anything.
- DE: Die Hilfe erklärt Schritt für Schritt, wie du alte Dashboard-Karten durch unsere ersetzt: was du ersetzt, was du behältst und wie dabei nichts verloren geht.

## 0.32.0
- **New: a big card for one room.** Choose a room and switch on *Big card with history*. It shows the advice, the readings with your limits and the curve of CO₂, fine dust, temperature or humidity over 6 hours, 24 hours or 7 days. The small card stays as it is.
- The new card of Blattwächter 0.11 can show this one as a tab.
- The help explains how to put a card on a dashboard.
- DE: **Neu: eine große Karte für einen Raum.** Wähle einen Raum und schalte *Große Karte mit Verlauf* ein. Sie zeigt den Rat, die Messwerte mit deinen Grenzen und die Kurve von CO₂, Feinstaub, Temperatur oder Luftfeuchte über 6 Stunden, 24 Stunden oder 7 Tage. Die kleine Karte bleibt, wie sie ist.
- DE: Die neue Karte von Blattwächter 0.11 kann diese hier als Reiter zeigen.
- DE: Die Hilfe erklärt, wie du eine Karte auf ein Dashboard legst.

## 0.31.1
- Fixed: the Luftwächter card on a dashboard sometimes showed "Configuration error" when a page was loaded for the first time.
- DE: Behoben: Die Luftwächter-Karte auf einem Dashboard zeigte beim ersten Laden einer Seite manchmal „Konfigurationsfehler“.

## 0.31.0
- New under Configure: **Temperature does not count here.** Choose rooms that are warm or cold on purpose, such as a boiler, utility or server room. Their temperature is still shown, but it no longer changes the colour or the advice. CO₂, fine dust and humidity count as before.
- From 40 °C on the temperature counts in every room, and the advice says "Very hot: please check the room" instead of "open the window". Luftwächter does not replace a smoke detector.
- The Windows widget follows this setting by itself, you do not need a new version of it.
- DE: Neu unter Konfigurieren: **Temperatur zählt hier nicht.** Wähle Räume, die mit Absicht warm oder kalt sind, zum Beispiel Heizungsraum, Hauswirtschaftsraum oder Serverraum. Ihre Temperatur wird weiter angezeigt, ändert aber weder Farbe noch Rat. CO₂, Feinstaub und Luftfeuchte zählen wie bisher.
- DE: Ab 40 °C zählt die Temperatur in jedem Raum, und der Rat lautet „Sehr heiß: bitte nachsehen“ statt „Fenster öffnen“. Luftwächter ersetzt keinen Rauchmelder.
- DE: Das Windows-Widget übernimmt die Einstellung von selbst, du brauchst dafür keine neue Version.

## 0.30.3
- Fixed: the label `airguard` on a **sensor** now only chooses which sensors count for its room. Before, a single labelled sensor emptied the device lists of all rooms. A label on a light, plug, heater or blind still limits the device lists, as before.
- DE: Behoben: Das Label `airguard` an einem **Sensor** wählt jetzt nur noch aus, welche Sensoren für seinen Raum zählen. Bisher leerte ein einziger Sensor mit Label die Gerätelisten aller Räume. Ein Label an Lampe, Steckdose, Heizung oder Rollo begrenzt die Gerätelisten weiterhin.

## 0.30.2
- Fixed: **the inside of a device no longer counts as room temperature.** The case of an electricity meter or a plug, and the core of a humidifier, are now left out. Before, they could make a room look far too warm.
- Fixed: Luftwächter could take its own average values for a room, if you had put its device into an area. That room is gone now, and the averages are right again.
- Fixed: a room whose air sensor is offline now says "No data" in grey. It no longer turns red because of the temperature alone.
- If you want such a sensor to count anyway, give it the label `airguard` in Home Assistant.
- DE: Behoben: **Das Innere eines Geräts zählt nicht mehr als Raumtemperatur.** Das Gehäuse eines Stromzählers oder einer Steckdose und der Kern eines Befeuchters bleiben jetzt außen vor. Bisher konnten sie einen Raum viel zu warm aussehen lassen.
- DE: Behoben: Luftwächter konnte seine eigenen Durchschnittswerte für einen Raum halten, wenn sein Gerät einem Bereich zugeordnet war. Dieser Raum ist jetzt weg, und die Durchschnitte stimmen wieder.
- DE: Behoben: Ein Raum, dessen Luftsensor offline ist, zeigt jetzt grau „Keine Messwerte“. Er wird nicht mehr allein wegen der Temperatur rot.
- DE: Soll so ein Sensor trotzdem zählen, gib ihm in Home Assistant das Label `airguard`.

## 0.30.1
- Fixed: in kiosk mode the bar at the top was missing, and with it the way to the other guardians. The bar now stays, and a clear button **Leave kiosk mode** is on every page.
- DE: Behoben: Im Kiosk-Modus fehlte die Leiste oben und damit der Weg zu den anderen Wächtern. Die Leiste bleibt jetzt, und auf jeder Seite steht ein deutlicher Knopf **Kiosk-Modus beenden**.
- Fixed: a warm or dry room said "All good" although it needed an eye. Now it says what it is, for example "Temperature too high: 24.9 °C".
- DE: Behoben: Ein zu warmer oder zu trockener Raum meldete "Alles in Ordnung", obwohl er im Auge zu behalten war. Jetzt steht dort, was los ist, zum Beispiel "Temperatur zu hoch: 24,9 °C".
- Fixed: a room now opens at its top. On the iPhone the empty strip above the bar is gone.
- DE: Behoben: Ein Raum öffnet sich jetzt am Seitenanfang. Auf dem iPhone ist der leere Streifen über der Leiste weg.

## 0.30.0
- **One family, one look.** Luftwächter, Blattwächter and Wasserwächter now look and work like one app: the same header, cards, buttons, windows, fonts and status words. Each keeps its own colour: green for plants, blue for water, violet for air.
- **A bar at the top** takes you from one guardian to the next. It shows only the ones you have installed. The small faces tell you how things stand there, and a dot means: have a look.
- **One language for all.** Choose EN or DE in the bar, and all guardians in this browser follow. Help is always at the right end of the bar.
- The header shows the house averages. In a room, the ventilation timer and Ask the AI are in the header; pin, copy link, copy status and the sound are under More.
- New faces, redrawn sharp in the style of the other two, and line icons instead of emoji. Administrators get a Settings button.
- Fixed: the mold note at the top names the rooms again.
- The page now has its own colours. It follows light and dark of Home Assistant, but no longer the colours of a theme. The dashboard card is unchanged.
- DE: **Eine Familie, ein Aussehen.** Luftwächter, Blattwächter und Wasserwächter sehen jetzt aus wie eine App und bedienen sich auch so: gleicher Kopf, gleiche Karten, Knöpfe, Fenster, Schriften und Worte für den Zustand. Jeder behält seine Farbe: Grün für Pflanzen, Blau für Wasser, Violett für Luft.
- DE: **Eine Leiste oben** bringt dich von einem Wächter zum nächsten. Sie zeigt nur die, die du installiert hast. Die kleinen Gesichter sagen, wie es dort steht, und ein Punkt heißt: Schau mal nach.
- DE: **Eine Sprache für alle.** Wähle EN oder DE in der Leiste, und alle Wächter in diesem Browser folgen. Die Hilfe steht immer rechts in der Leiste.
- DE: Der Kopf zeigt die Durchschnittswerte des Hauses. Im Raum stehen Lüftungs-Timer und KI fragen im Kopf; Anheften, Link kopieren, Status kopieren und der Ton sind unter Mehr.
- DE: Neue Gesichter, scharf gezeichnet im Stil der beiden anderen, und Linien-Symbole statt Emoji. Administratoren bekommen einen Knopf Einstellungen.
- DE: Behoben: Der Schimmel-Hinweis oben nennt wieder die Räume.
- DE: Die Seite hat jetzt eigene Farben. Sie folgt Hell und Dunkel von Home Assistant, aber nicht mehr den Farben eines Themes. Die Dashboard-Karte ist unverändert.

## 0.29.0
- New: **plant-friendly airing.** If a planting of Blattwächter 0.6 grows in the room and it is below 10 °C outside, the advice is 5 minutes and names the cold draught.
- DE: Neu: **Lüften mit Rücksicht auf Pflanzen.** Wächst im Raum eine Pflanzung aus Blattwächter 0.6 und sind es draußen unter 10 °C, lautet der Rat 5 Minuten, mit Hinweis auf den kalten Luftzug.
- New: **humidity explained.** Above 60 % the advice says if plants were watered in the room within the last 3 hours (Wasserwächter 0.4), or if a harvest is drying there. The mold warning stays as it was.
- DE: Neu: **Feuchte erklärt.** Über 60 % sagt der Rat, ob im Raum in den letzten 3 Stunden gegossen wurde (Wasserwächter 0.4) oder ob dort eine Ernte trocknet. Die Schimmelwarnung bleibt, wie sie war.

## 0.28.0
- New: **Luftwächter helps your harvest dry.** Blattwächter 0.5 can read a room from here, warn when the air is too humid for drying, and show the advice for that room.
- DE: Neu: **Luftwächter hilft beim Trocknen der Ernte.** Blattwächter 0.5 kann einen Raum von hier lesen, vor zu feuchter Luft beim Trocknen warnen und den Rat für diesen Raum zeigen.
- New for automations: each room sensor has the attributes `room`, `room_name`, `humidity` and `temperature`.
- DE: Neu für Automationen: Jeder Raumsensor hat die Attribute `room`, `room_name`, `humidity` und `temperature`.

## 0.27.2
- New: on the phone, a **☰ button** at the top left opens the menu of Home Assistant, as in Wasserwächter and Blattwächter.
- DE: Neu: Auf dem Handy öffnet ein **☰-Knopf** oben links das Menü von Home Assistant, wie im Wasserwächter und Blattwächter.

## 0.27.1
- If you like the app, you can now also support it via PayPal, next to the coffee link.
- DE: Wenn dir die App gefällt, kannst du sie jetzt auch per PayPal unterstützen, neben dem Kaffee-Link.

## 0.27.0
- New: the help answers **"How do I …"** in nine short step-by-step guides (add a room, change a sensor, hide a room, limits, reminders, rain, AI, alerts, view). Administrators get a button that opens the right page of Home Assistant.
- DE: Neu: Die Hilfe beantwortet **„Wie geht das …“** in neun kurzen Schritt-für-Schritt-Anleitungen (Raum hinzufügen, Sensor ändern, Raum ausblenden, Grenzen, Erinnerungen, Regen, KI, Hinweise, Ansicht). Administratoren bekommen einen Knopf, der die richtige Seite von Home Assistant öffnet.
- New: the help shows the faces of the guardian and, in a room, your current values next to the limits.
- DE: Neu: Die Hilfe zeigt die Gesichter des Wächters und in einem Raum deine aktuellen Werte neben den Grenzen.
- Improved: the help keeps its place while new readings arrive, its close button stays in view, and every link and button can be reached with the Tab key.
- DE: Verbessert: Die Hilfe behält ihre Stelle, wenn neue Werte kommen, der Schließen-Knopf bleibt sichtbar, und alle Links und Knöpfe sind mit der Tab-Taste erreichbar.

## 0.26.0
- New: **ask your AI about a room.** With an AI Task in Home Assistant, the room view has an "Ask the AI" button. It explains how the readings fit together and names one next step. Nothing is sent unless you tap it. The action `luftwaechter.ask_ai` does the same for automations.
- DE: Neu: **Frag deine KI zu einem Raum.** Mit einem AI Task in Home Assistant hat die Raumansicht den Knopf „KI fragen“. Die KI erklärt, wie die Werte zusammenpassen, und nennt einen nächsten Schritt. Gesendet wird nur, wenn du tippst. Die Aktion `luftwaechter.ask_ai` macht dasselbe für Automationen.
- New: **update bar.** Administrators see a new version in the panel, install it there and restart Home Assistant with two taps.
- DE: Neu: **Update-Leiste.** Administratoren sehen eine neue Version im Panel, installieren sie dort und starten Home Assistant mit zweimal Tippen neu.
- New: **own window** (More menu) for the desktop, without the Home Assistant sidebar.
- DE: Neu: **eigenes Fenster** (Mehr-Menü) für den Desktop, ohne die Seitenleiste von Home Assistant.
- New: tap a reading in the room view to open its history in Home Assistant.
- DE: Neu: Tippe in der Raumansicht auf einen Messwert, um seinen Verlauf in Home Assistant zu öffnen.

## 0.25.1
- Fix: Luftwächter no longer uses the deprecated Home Assistant constant `CONCENTRATION_PARTS_PER_MILLION` (it is removed in Home Assistant 2027.8). The CO2 unit is now the plain string `ppm`, which works on old and new Home Assistant versions. Nothing changes for you: entities, history and dashboards stay the same.
- DE: Fix: Luftwächter verwendet die veraltete Home-Assistant-Konstante `CONCENTRATION_PARTS_PER_MILLION` nicht mehr (sie entfällt in Home Assistant 2027.8). Die CO2-Einheit ist jetzt der einfache Text `ppm`, der in alten und neuen Home-Assistant-Versionen funktioniert. Für dich ändert sich nichts: Entitäten, Verlauf und Dashboards bleiben gleich.
- Tests: a new test fails if any Luftwächter file imports a deprecated `CONCENTRATION_*` constant.
- DE: Tests: ein neuer Test schlägt fehl, wenn eine Luftwächter-Datei eine veraltete `CONCENTRATION_*`-Konstante importiert.

## 0.25.0
- New: the **air score.** The house summary and every room view now say "Today: good air 87 % of the time · 7 days: 91 %". It counts how long each room spends in good, fair and poor air, keeps its count across restarts and does not count gaps when Home Assistant was off. The new sensor `sensor.luftwachter_air_score_today` (attributes `week` and `rooms`) is ready for dashboards and automations. Nothing is shown until 10 minutes are counted, so there is never an invented number.
- DE: Neu: der **Luftwert.** Die Haus-Zusammenfassung und jede Raumansicht sagen jetzt „Heute: 87 % der Zeit gute Luft · 7 Tage: 91 %“. Er zählt, wie lange jeder Raum in guter, mittlerer und schlechter Luft ist, behält die Zählung über Neustarts und zählt keine Lücken, in denen Home Assistant aus war. Der neue Sensor `sensor.luftwachter_air_score_today` (Attribute `week` und `rooms`) ist für Dashboards und Automationen bereit. Bis 10 Minuten gezählt sind, wird nichts angezeigt, es gibt also nie eine erfundene Zahl.
- Tests: five new tests (counting, minimum time, gaps, days, rooms, panel text in English and German).
- DE: Tests: fünf neue Tests (Zählen, Mindestzeit, Lücken, Tage, Räume, Panel-Text auf Deutsch und Englisch).

## 0.24.0
- New: **the Luftwächter mascot** (a calm shield face with a leaf) replaces the emoji faces in the Lovelace card, the house summary and the panel. It has a face for good, fair, poor and no data, and a light-ring variant that is chosen automatically on dark themes.
- DE: Neu: **das Luftwächter-Maskottchen** (ein ruhiges Schildgesicht mit Blatt) ersetzt die Emoji-Gesichter in der Lovelace-Karte, in der Haus-Zusammenfassung und im Panel. Es gibt ein Gesicht für gut, mittel, schlecht und keine Daten sowie eine Variante mit hellem Ring, die bei dunklen Themes automatisch gewählt wird.
- New: the card option **`face_style: emoji`** (also in the visual editor) and the panel menu entry or key **G** switch back to the emoji faces; the choice in the panel is remembered per browser and reset by "Reset view".
- DE: Neu: die Kartenoption **`face_style: emoji`** (auch im grafischen Editor) und der Panel-Menüpunkt oder die Taste **G** schalten auf die Emoji-Gesichter zurück; im Panel wird die Wahl pro Browser gemerkt und von "Ansicht zurücksetzen" zurückgesetzt.
- Repaired: if a mascot image cannot be loaded (blocked path, offline), the emoji face is shown instead of an empty space.
- DE: Repariert: lässt sich ein Maskottchen-Bild nicht laden (gesperrter Pfad, offline), erscheint das Emoji-Gesicht statt einer Lücke.
- Tests: the panel test covers the mascot, the dark variant, the fallback and the G key; a quality test checks that all ten images exist.
- DE: Tests: Der Panel-Test prüft Maskottchen, dunkle Variante, Ersatzanzeige und die Taste G; ein Qualitätstest prüft, dass alle zehn Bilder vorhanden sind.

## 0.23.0
- New: the **Lovelace card has a visual editor** (card picker → Edit), so no YAML is needed. New options: `compact` (one slim line), `symbols` (shapes next to the colours, readable without colours), `accent` (coloured edge), `rooms` and `title` for the house summary, and `tap_action: panel` (a tap opens the panel at that room). The card is announced to screen readers ("Office: good air") and works with the keyboard. It also fits the new sections dashboards (grid options). Everything is off by default; existing cards look the same.
- New: action **`luftwaechter.test_reminder`** fires one sample window reminder (optional room and message), so the phone and speaker automation can be tested without opening a window.
- New: the window-reminder blueprint can **speak only while someone is home** (person, group or binary sensor) and can make the **push open the Luftwächter panel** at the room of the window (both off by default).
- New: **System information** shows the version, the number of rooms and whether the last update worked.
- New: all services (snooze, skip, clear, refresh, test) have names and descriptions in English and German in Developer tools; every option has a description; equal start and end hours of the reminders are rejected with a clear message.
- New: the browser tab title starts with the face of the house level (🙂 😐 😷).
- New: **docs/BLUEPRINTS.md** lists every blueprint with all inputs and an import button; it is generated from the blueprint files and checked by the tests.
- Repaired: the release workflow now refuses to publish when the version has no CHANGELOG section, no German lines, or differs between `manifest.json` and the code (before it published an empty stub).
- Repaired: lint errors in the tests; CI now lints the whole repository and checks the card file too.
- Improved: 13 new tests (translations en/de equal, every service and option described, versions agree, DE changelog lines, blueprint page up to date, front-end files parse, card options documented, test reminder, hours check, system health).
- Improved: GitHub page with a card option table and picture, a richer bug-report form (versions, area, browser, checklist), a stale-issue bot and an optional pre-commit setup.
- DE: Neu: Die **Lovelace-Karte hat einen grafischen Editor** (Kartenauswahl → Bearbeiten), YAML ist nicht mehr nötig. Neue Optionen: `compact` (eine schmale Zeile), `symbols` (Formen neben den Farben, auch ohne Farben lesbar), `accent` (farbiger Rand), `rooms` und `title` für die Haus-Übersicht sowie `tap_action: panel` (Antippen öffnet das Panel beim Raum). Screenreader lesen die Karte vor („Büro: gute Luft“), sie lässt sich mit der Tastatur bedienen und passt zu den neuen Bereiche-Dashboards. Alles ist standardmäßig aus; bestehende Karten sehen gleich aus.
- DE: Neu: Aktion **`luftwaechter.test_reminder`** löst eine Beispiel-Fenstererinnerung aus (optional Raum und Text), damit Handy und Lautsprecher ohne offenes Fenster getestet werden können.
- DE: Neu: Der Fenster-Blueprint kann **nur sprechen, solange jemand zu Hause ist** (Person, Gruppe oder Binärsensor) und die Meldung beim Antippen das **Luftwächter-Panel** beim Raum des Fensters öffnen lassen (beides standardmäßig aus).
- DE: Neu: **Systeminformationen** zeigen Version, Raumanzahl und ob das letzte Update geklappt hat.
- DE: Neu: Alle Aktionen haben Namen und Beschreibungen auf Deutsch und Englisch; jede Option hat eine Beschreibung; gleiche Start- und Endstunde der Erinnerungen wird mit einer klaren Meldung abgelehnt.
- DE: Neu: Der Browser-Tab beginnt mit dem Gesicht des Hauses (🙂 😐 😷).
- DE: Neu: **docs/BLUEPRINTS.md** listet jeden Blueprint mit allen Eingaben und Import-Knopf; die Seite wird aus den Blueprint-Dateien erzeugt und von den Tests geprüft.
- DE: Repariert: Der Release-Ablauf veröffentlicht nicht mehr, wenn für die Version kein CHANGELOG-Abschnitt, keine deutschen Zeilen oder abweichende Versionen vorliegen (vorher entstand ein leerer Eintrag).
- DE: Repariert: Lint-Fehler in den Tests; die CI prüft jetzt das ganze Repository und die Karten-Datei.
- DE: Verbessert: 13 neue Tests; GitHub-Seite mit Optionstabelle und Bild für die Karte, ausführlicherem Fehlerformular, Bot für alte Meldungen und optionalem pre-commit.

## 0.22.0
- New: the window-reminder and airing-timer blueprints get an optional **Voice on/off switch** (an input_boolean or switch). The voice is spoken only while it is on; the phone push is not affected.
- Docs: install steps now lead with a Marketplace search for Luftwächter, with "Add from link" as the fallback (thanks to the HACS reviewer for the hint).
- Docs: new README section "Where to set up reminders, speaker, sound and rain sensor" (where the speaker is chosen, how to turn the voice on or off, how the rain sensor changes the advice).
- DE: Neu: Die Blueprints Fenster-Erinnerung und Lüftungs-Timer haben einen optionalen **Ein/Aus-Schalter für die Stimme** (input_boolean oder switch). Gesprochen wird nur, solange er an ist; die Handy-Push-Nachricht bleibt unberührt.
- DE: Doku: Die Installation beginnt jetzt mit der Marketplace-Suche nach Luftwächter, „Über Link hinzufügen“ ist der Ausweichweg.
- DE: Doku: neuer Abschnitt „Wo man Erinnerungen, Lautsprecher, Ton und Regensensor einstellt“.

## 0.21.0
- New: **Lovelace card** `custom:luftwaechter-card` (one room or the whole house). It is added to the dashboards automatically; it follows the Home Assistant language.
- New blueprint **pause heating while a window is open (opt-in)**: snapshot, switch off, restore. Luftwächter itself still never switches anything.
- New blueprint **airing timer, "close the window now"** (speech and/or notification).
- DE: Neu: **Lovelace-Karte** `custom:luftwaechter-card` (ein Raum oder das ganze Haus). Sie wird automatisch zu den Dashboards hinzugefügt und folgt der Home-Assistant-Sprache.
- DE: Neuer Blueprint **Heizung pausieren, solange ein Fenster offen ist (freiwillig)**: Schnappschuss, ausschalten, wiederherstellen. Luftwächter selbst schaltet weiterhin nichts.
- DE: Neuer Blueprint **Lüftungs-Timer „Fenster jetzt schließen“** (Sprache und/oder Meldung).

## 0.20.0
- New: **window reminders.** A window open for the first wait (10 min), while it is colder than your limit outside (10 °C) and inside your active hours (08 to 22), fires the event `luftwaechter_reminder` and repeats every 5 minutes (all adjustable under Configure). New sensors `binary_sensor.luftwachter_window_reminder` and `binary_sensor.luftwachter_<area>_window_reminder`.
- New: **snooze, skip and mute.** Actions `luftwaechter.snooze`, `luftwaechter.skip_until_closed` and `luftwaechter.clear_snooze`; options *Never remind for these windows* and *Mute reminders while on*. Snoozes survive restarts.
- New: **outside temperature sensor** option; it feeds the close-window advice and the reminders (the weather entity stays the fallback).
- New blueprint **window open too long (phone and speakers)** with *Snooze* and *Skip until closed* buttons on the phone notification.
- Four more tests.
- DE: Neu: **Fenster-Erinnerungen.** Ein Fenster, das die erste Wartezeit (10 min) offen ist, während es draußen kälter als Ihre Grenze ist (10 °C) und innerhalb Ihrer aktiven Zeit (8 bis 22 Uhr), löst das Ereignis `luftwaechter_reminder` aus und wiederholt es alle 5 Minuten (alles unter Konfigurieren einstellbar). Neue Sensoren `binary_sensor.luftwachter_window_reminder` und `binary_sensor.luftwachter_<bereich>_window_reminder`.
- DE: Neu: **Schlummern, Überspringen und Stummschalten.** Aktionen `luftwaechter.snooze`, `luftwaechter.skip_until_closed` und `luftwaechter.clear_snooze`; Optionen *Für diese Fenster nie erinnern* und *Erinnerungen stumm, solange an*. Schlummern übersteht Neustarts.
- DE: Neu: Option **Außentemperatur-Sensor**; sie speist den Rat „Fenster schließen“ und die Erinnerungen (die Wetter-Entität bleibt Ersatz).
- DE: Neuer Blueprint **Fenster zu lange offen (Handy und Lautsprecher)** mit den Tasten *Schlummern* und *Bis zum Schließen überspringen* in der Handy-Meldung.

## 0.19.0
- New: **rain sensor.** Luftwächter uses a binary sensor that is on while it rains: the one you pick under Configure → *Rain sensor*, or automatically a binary sensor whose name ends in rain or Regen. With rain, an open window with good air is advised to be closed, and a closed room that needs fresh air is told to wait until the rain stops (unless the air is already stale). Without a rain sensor everything works as before, using the weather entity.
- Three more tests.
- DE: Neu: **Regensensor.** Luftwächter nutzt einen Binärsensor, der bei Regen an ist: den unter Konfigurieren → *Regensensor* gewählten oder automatisch einen Binärsensor, dessen Name auf rain oder Regen endet. Bei Regen wird ein offenes Fenster mit guter Luft zum Schließen geraten, und ein geschlossener Raum, der frische Luft braucht, soll warten, bis der Regen aufhört (außer die Luft ist schon verbraucht). Ohne Regensensor bleibt alles wie bisher über die Wetter-Entität.

## 0.18.0
- New: **smarter "close the window" advice.** A window that is open while the air is good again (CO₂ below your good limit) is now reported as "Please close the window" when it has been open 5 minutes or more and it is below 10 °C outside, or as soon as it rains. The advice shows how long the window has been open.
- New binary sensor `binary_sensor.luftwachter_<room>_close_window` (on while the advice is "close the window") and the house sensor attributes `close` and `close_rooms`. Rooms with a "close" advice now count as needing attention.
- Window contacts are found more reliably: device class window or opening, and door contacts whose name says window or Fenster.
- Nothing is switched automatically. It only changes advice, texts and entities.
- Four more tests.
- DE: Neu: **klügerer Rat „Fenster schließen“.** Ein offenes Fenster bei wieder guter Luft (CO₂ unter Ihrer Grenze) meldet jetzt „Bitte Fenster schließen“, wenn es seit 5 Minuten oder länger offen ist und draußen weniger als 10 °C sind, oder sobald es regnet. Der Rat zeigt, wie lange das Fenster offen ist.
- DE: Neuer Binärsensor `binary_sensor.luftwachter_<Raum>_close_window` (an, solange der Rat „Fenster schließen“ lautet) und die Attribute `close` und `close_rooms` am Haus-Sensor. Räume mit „schließen“ zählen jetzt als „braucht Aufmerksamkeit“.
- DE: Fensterkontakte werden besser erkannt: Geräteklasse Fenster oder Öffnung sowie Türkontakte, deren Name Fenster oder window enthält.
- DE: Es wird nichts automatisch geschaltet. Es ändern sich nur Rat, Texte und Entitäten.

## 0.17.1
- Repaired: the coffee link in the panel help was dark on dark and hard to read; it now uses the theme colour.
- DE: Repariert: Der Kaffee-Link in der Panel-Hilfe war dunkel auf dunkel und schlecht lesbar; er nutzt jetzt die Themenfarbe.

## 0.17.0
- New: a quiet, optional **Buy me a coffee** link in the panel help, a *Sponsor* button on the GitHub page and a short "Support the project" section in the README. Nothing is shown in Home Assistant outside the help dialog.
- DE: Neu: ein dezenter, freiwilliger **Kaffee-Link** in der Panel-Hilfe, ein *Sponsor*-Button auf der GitHub-Seite und ein kurzer Abschnitt „Support the project“ in der README. Außerhalb des Hilfe-Dialogs wird in Home Assistant nichts angezeigt.

## 0.16.0
- New option **Mold risk from humidity of** (50 to 90 %, default 70 %) under Configure. The mold tip, the mold-risk binary sensor and the panel bar all follow it.
- New sensors `sensor.luftwachter_average_temperature` and `sensor.luftwachter_average_humidity`.
- The overview shows an **average line** (CO₂, temperature, humidity) under "rooms good".
- The mold bar no longer says a fixed percentage, so it stays right when you change the limit.
- New keys **A** (browser alerts on / off) and **B** (colour-blind mode). The help lists them.
- New blueprint **speak when a room turns poor** (text to speech on the speakers you pick).
- The README screenshots were regenerated with the current panel.
- New [`docs/UPGRADING.md`](docs/UPGRADING.md): which entities and options came with which version.
- GitHub page: settings text, entities table, keys and FAQ updated (English and German); two more automation examples and dashboard cards for humidity.
- New issue form **Wording or translation**.
- Five more tests (configurable mold limit, averages, new entities, colour-blind key, average line); the blueprint test expects six blueprints.
- DE: Neue Option **Schimmelgefahr ab Luftfeuchte von** (50 bis 90 %, Standard 70 %) unter „Konfigurieren“. Tipp, Binärsensor und Panel-Leiste folgen ihr.
- DE: Neue Sensoren `sensor.luftwachter_average_temperature` und `sensor.luftwachter_average_humidity`.
- DE: Die Übersicht zeigt eine **Durchschnittszeile** (CO₂, Temperatur, Luftfeuchte) unter „Räume gut“.
- DE: Die Schimmel-Leiste nennt keine feste Prozentzahl mehr und bleibt richtig, wenn du die Grenze änderst.
- DE: Neue Tasten **A** (Browser-Hinweise an / aus) und **B** (Farbenblind-Modus). Die Hilfe nennt sie.
- DE: Neuer Blueprint **Sprechen, wenn ein Raum schlecht wird** (Sprachausgabe auf den gewählten Lautsprechern).
- DE: Die Screenshots der Startseite wurden mit dem aktuellen Panel neu erzeugt.
- DE: Neue Seite [`docs/UPGRADING.md`](docs/UPGRADING.md): welche Entitäten und Optionen zu welcher Version kamen.
- DE: GitHub-Seite: Einstellungen, Entitäten, Tasten und FAQ aktualisiert; zwei weitere Beispiele und Dashboard-Karten für Luftfeuchte.
- DE: Neues Ticket-Formular **Formulierung oder Übersetzung**.

## 0.15.0
- New sensor `sensor.luftwachter_average_co2`: average CO₂ of all rooms, ready for a gauge card.
- New binary sensor `binary_sensor.luftwachter_mold_risk`: on while a room's humidity is 70 % or more, with the rooms as attributes.
- The panel shows a **mold-risk bar** (like the quiet-sensor bar) naming the rooms.
- New keys: **E** saves the room history as CSV, **+** and **−** change the text size. The help lists them.
- Every entity now has a fitting icon.
- Two more blueprints: **warn me about mold risk** and **daily air summary** (a message at a time you choose).
- The house sensor carries `co2_avg`, `mold` and `mold_rooms`; the diagnostics also report the integration version, the average CO₂ and mold rooms.
- GitHub page: dashboard ideas ([`docs/DASHBOARD.md`](docs/DASHBOARD.md)), an architecture page with a diagram ([`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)), three new FAQ answers, a Home Assistant version badge, German FAQ.
- Two more automation examples (mold risk, morning summary).
- CONTRIBUTING: a checklist before a pull request; new `.editorconfig`; the issue chooser links to discussions, the FAQ and the security policy.
- Four more tests (average CO₂ and mold in the engine, the new entities and icons, panel keys and mold bar).
- DE: Neuer Sensor `sensor.luftwachter_average_co2`: durchschnittlicher CO₂-Wert aller Räume, passend für eine Tacho-Karte.
- DE: Neuer Binärsensor `binary_sensor.luftwachter_mold_risk`: an, solange in einem Raum die Luftfeuchte 70 % oder mehr beträgt, mit den Räumen als Attribut.
- DE: Das Panel zeigt eine **Schimmel-Leiste** mit den Raumnamen.
- DE: Neue Tasten: **E** speichert den Verlauf als CSV, **+** und **−** ändern die Textgröße. Die Hilfe nennt sie.
- DE: Jede Entität hat jetzt ein passendes Symbol.
- DE: Zwei weitere Blueprints: **Schimmelgefahr melden** und **tägliche Luft-Zusammenfassung** (Nachricht zur gewählten Uhrzeit).
- DE: Haus-Sensor und Diagnose enthalten zusätzliche Werte (Durchschnitts-CO₂, Schimmel-Räume, Version der Integration).
- DE: GitHub-Seite: Dashboard-Ideen, Architektur-Seite mit Schaubild, drei neue FAQ-Antworten, Versions-Abzeichen, deutsche FAQ.
- DE: Zwei weitere Automations-Beispiele (Schimmel, Morgen-Zusammenfassung).
- DE: CONTRIBUTING mit Checkliste, neue `.editorconfig`, der Ticket-Auswahlschirm verweist auf Diskussionen, FAQ und Sicherheitsrichtlinie.

## 0.14.0
- New sensor `sensor.luftwachter_rooms_to_ventilate`: how many rooms advise opening a window right now (the rooms are in its attributes). Good for a dashboard badge or a spoken hint.
- New third **blueprint** "tell me when a sensor goes quiet" for the sensor-problem binary sensor, with a wait time so short gaps are ignored.
- The panel shows a **warning bar** when a room's air sensor has gone quiet, naming the rooms.
- Keys **L** (switch language) and **Home / End** (first / last room); the help lists them.
- The house sensor and the diagnostics now include `silent_rooms` and `ventilate_rooms`, which makes bug reports easier to read.
- New [`docs/AUTOMATION-EXAMPLES.md`](docs/AUTOMATION-EXAMPLES.md) with five copy-and-paste automations.
- GitHub page: entities table, blueprint section, features list and contents bar updated (English and German).
- Three more tests; the blueprint test now expects three blueprints and checks every input is used.
- DE: Neuer Sensor `sensor.luftwachter_rooms_to_ventilate`: wie viele Räume gerade „Fenster öffnen“ raten (die Räume stehen in den Attributen).
- DE: Dritter **Blueprint** „Sag Bescheid, wenn ein Sensor verstummt“ mit Wartezeit.
- DE: Das Panel zeigt eine **Warnleiste**, wenn der Luftsensor eines Raums nichts mehr meldet, mit den Raumnamen.
- DE: Tasten **L** (Sprache wechseln) und **Pos1 / Ende** (erster / letzter Raum); die Hilfe nennt sie.
- DE: Haus-Sensor und Diagnose enthalten jetzt `silent_rooms` und `ventilate_rooms`.
- DE: Neue Sammlung [`docs/AUTOMATION-EXAMPLES.md`](docs/AUTOMATION-EXAMPLES.md) mit fünf Automationen zum Kopieren.
- DE: GitHub-Seite: Entitäten, Blueprints, Funktionsliste und Inhaltsleiste aktualisiert.

## 0.13.0
- **Number keys 1–9** jump straight to a room; **T** cycles the chart range (6 h, 24 h, 7 d). Both are listed in the help.
- The **browser tab title names the room** you are looking at, so several tabs are easy to tell apart.
- New **sensor problem** binary sensor (`binary_sensor.luftwachter_sensor_problem`, diagnostic): on while a room's air sensor has stopped reporting or was ignored as stale. It lists the rooms, so one automation can tell you a battery is empty.
- The house model now carries `silent_rooms` for the same purpose.
- GitHub page: new **Compatibility** and **Uninstall** sections (English and German), the entities table lists the new sensor, and the keyboard lines name the new keys.
- New [`docs/TRANSLATING.md`](docs/TRANSLATING.md): how to add a language to the panel and the advice texts.
- The validation workflow now runs with read-only permissions and cancels superseded runs.
- Three more tests (silent rooms in the engine, the new binary sensor, keys 1–9 / T / tab title in the panel).
- DE: **Zifferntasten 1–9** springen direkt zu einem Raum, **T** schaltet den Zeitraum des Verlaufs um (6 h, 24 h, 7 T). Beides steht in der Hilfe.
- DE: Der **Titel des Browser-Tabs nennt den Raum**, den du ansiehst.
- DE: Neuer Binärsensor **Sensor-Problem** (`binary_sensor.luftwachter_sensor_problem`): an, solange der Luftsensor eines Raums nichts mehr meldet oder als veraltet ignoriert wurde. Er nennt die Räume, so meldet dir eine Automation z. B. eine leere Batterie.
- DE: GitHub-Seite mit neuen Abschnitten **Kompatibilität** und **Deinstallation**; die Entitäten-Tabelle nennt den neuen Sensor.
- DE: Neue Anleitung [`docs/TRANSLATING.md`](docs/TRANSLATING.md) zum Hinzufügen einer Sprache.
- DE: Der Prüf-Workflow läuft mit Nur-Lese-Rechten und bricht überholte Läufe ab.

## 0.12.0
- **Kiosk mode** for wall tablets (key `K`, More menu, or `#kiosk` in the link): biggest text, rooms rotate by themselves, buttons fade out but stay reachable.
- **Browser alerts** (opt-in, More menu): a notification when a room turns poor while the tab is in the background.
- **Language** choice in the More menu (automatic, German, English) for this browser, independent of the profile language.
- **Reset view settings** in the More menu clears pins, sort, size, list view, color-blind mode and the rest if the panel is ever stuck in a state you do not like.
- Settings now keep working when the browser blocks local storage (private window, locked-down kiosk profile): they last until the page is closed instead of silently failing.
- New sensor `sensor.luftwachter_worst_room`: the name of the room with the worst air, for voice assistants and dashboards.
- README: the FAQ folds open and closed, kiosk and alerts are documented, English and German.
- `CITATION.cff`, so GitHub shows "Cite this repository".
- Tests: 34, plus panel checks for language override, kiosk, reset and the new menu entries.
- DE: Kiosk-Modus für Wandtablets (Taste `K`), Browser-Hinweise (optional), Sprachwahl und „Ansicht zurücksetzen“ im Menü, Einstellungen funktionieren auch bei gesperrtem Speicher, neuer Sensor „Schlechtester Raum“, FAQ klappbar, `CITATION.cff`.

## 0.11.0
- New binary sensor per room, `binary_sensor.luftwachter_<room>_ventilate`: on while the advice is "open the window". The simplest trigger for your own automations.
- New blueprint "remind me to ventilate": pick the room's ventilate sensor, set how long the advice must last, choose the action. One-click import badge in the README.
- The overview says how many rooms are fine ("3 of 5 rooms have good air").
- Screen readers announce level changes ("Office: Poor") without moving the focus.
- Tiles show the full advice as a tooltip.
- More menu: "Print / save as PDF" (the print layout hides buttons and menus).
- Blueprint test now checks every blueprint in the folder.
- Tests: 33, plus panel checks for the summary line, tooltip, print entry and announcer.
- README: second blueprint, new entity row and a screen-reader line in the feature list, English and German.
- DE: Neuer Lüften-Sensor pro Raum (`binary_sensor.luftwachter_<raum>_ventilate`), neuer Blueprint „Ans Lüften erinnern“, Übersicht zeigt „3 von 5 Räumen haben gute Luft“, Screenreader-Ansagen bei Wechsel, Tooltips an den Kacheln, Menüpunkt „Drucken / als PDF speichern“.

## 0.10.0
- Help dialog: a proper keyboard shortcut table instead of one long line; the `?` key opens the help too.
- Key `C` copies the house summary (the same text as the menu entry) without opening the menu.
- Touch: swipe left or right in the room view to switch rooms.
- The browser tab title shows the state, e.g. "Luftwächter · 2 of 5 need attention", so you can see it from another tab.
- New sensor `sensor.luftwachter_good_rooms`: the share of rooms with good air in %, with `good` and `total` attributes. Handy for dashboards and automations.
- House sensor attributes `good` and `total`.
- Entity and service icons (`icons.json`).
- Diagnostics download now also lists version, room counts, attention count and the stale limit.
- GitHub: `SUPPORT.md` (where to ask what), README "Quick start" in three steps, updated entity table and contents.
- Tests: 31 (good-rooms sensor, diagnostics) plus panel checks for the shortcut table, `?`, tab title and swipe.
- DE: Tastenkürzel-Tabelle in der Hilfe und `?`-Taste, Taste `C` kopiert die Hausübersicht, Wischen wechselt den Raum, Tab-Titel zeigt den Zustand, neuer Sensor „Gute Räume (%)“, Symbole, mehr Diagnose-Daten, `SUPPORT.md` und Schnellstart im README.

## 0.9.0
- Pin favourite rooms: a ☆ button in the room view (key `P`) keeps a room on top in every sort order, remembered per browser.
- New sort order "Highest CO₂ first"; the sort button now cycles worst first, name, highest CO₂.
- Home Assistant **Repairs** hint when no room has been found for about 5 minutes, with the steps to fix it; it clears itself once a room appears.
- German README (`README.de.md`) with install, settings, entities and troubleshooting.
- README: new "Windows widget" section that explains which of the two to use, and links both ways.
- Tests: 30 (repair issue, sorting, pinning).
- DE: Räume anheften (☆, Taste `P`), neue Sortierung "Höchstes CO₂ zuerst", Reparaturen-Hinweis wenn kein Raum gefunden wird, deutsche README, Abschnitt zum Windows-Widget.

## 0.8.0
- Header decluttered: sorting, filters, list view, rotate, full screen, text size and more now live in a labelled **More** menu (key `M`), with check marks for what is on.
- Tiles show a small sparkline of the last hour, and the tooltip on the level badge tells how long the room has been at that level. The room view shows it too ("Poor for 1 h 35 min"). New room attribute `since` (minutes).
- Color-blind mode (menu): readings get symbols (✓ ! ✕) in addition to colours, on tiles and in the room view.
- "Refresh now" in the menu runs the `luftwaechter.refresh` action from the panel.
- New automation blueprint: react when a room reaches a level (notification, speech, anything), with an optional room filter. Import it from the README.
- Every release now carries `luftwaechter.zip` for manual installs.
- README: blueprint section, manual install steps, download badge, menu screenshot, updated shortcuts and FAQ.
- Tests: 29 (sparkline and time in level, blueprint check) plus new panel checks.
- DE: Menü "Mehr" statt vieler Knöpfe im Kopf, Verlaufslinie auf den Kacheln, "seit wie lange" pro Raum, Farbenblind-Modus, "Jetzt aktualisieren", Automations-Blueprint, ZIP für manuelle Installation bei jeder Version.

## 0.7.0
- Mold risk: rooms at 70 % humidity or more get a warning and a tip, and the room view shows the dew point.
- New entity `binary_sensor.luftwachter_attention`: on while any room is poor or advises opening or waiting. Attributes list the rooms and the worst one.
- The house sensor reports `attention`, `attention_rooms` and `worst_room` for your own automations and cards.
- New option: how many minutes without data before the panel warns (default 10).
- Panel: search box for houses with six or more rooms (press `/`).
- Panel: list view for the overview (press `V`), remembered per browser.
- Panel: optional sound when the ventilation timer ends (bell button), remembered per browser.
- Panel: "Copy link" in the room view for the deep link to that room.
- Accessibility: respects reduced motion and Windows high contrast mode.
- Docs: entity IDs in the README now match the real ones (`sensor.luftwachter_house`).
- Quality: new lint job (ruff and a JavaScript syntax check) in CI, 27 tests.
- DE: Schimmelwarnung ab 70 % Luftfeuchtigkeit mit Taupunkt, neue Entität `binary_sensor.luftwachter_attention`, einstellbare Veraltet-Warnung, Raumsuche, Listenansicht, Signalton für den Lüftungs-Timer, Link kopieren.

## 0.6.0
- Tiles list all four readings, and a new CO₂ ranking card compares the rooms.
- History chart: axis labels, a marker for the latest value, and a CSV download.
- Rotate mode (⟳ or R) steps through the rooms for wall displays; full screen asks the device to keep the screen on.
- Header stays visible while scrolling; the help dialog keeps keyboard focus and returns it when closed.
- Verified in light and dark themes.
- New option: hide areas you do not want in the panel.
- README: animated demo, light theme and phone screenshots, more badges, updated settings and tablet tips.
- DE: Messwerte auf allen Kacheln, CO₂-Vergleich, Achsenbeschriftung und CSV-Export, Durchschalt-Modus, Bereiche ausblenden, Hell/Dunkel geprüft, neue Demo in der README.

## 0.5.0
- Docs: install and update now use the Home Assistant **Marketplace** (it replaced HACS in 2026.11), with the new "Add from link" steps and the risk notice; HACS steps still work on older versions.
- Settings: adjustable CO₂ and fine dust limits (Configure on the integration); panel gauges, help and advice follow them.
- Trend arrows (rising / falling) on tiles and in the room view; `trend` attribute per room.
- Event `luftwaechter_level_changed` whenever a room changes level, for automations.
- Panel: "Only problems" filter and keyboard shortcuts (S, O, F, H, arrows, Esc).
- README: German and timer screenshots, Update, Settings, Events and Roadmap sections. Bug report form asks how you installed and for diagnostics.
- DE: Installation und Update über den Marketplace, einstellbare Grenzwerte für CO₂ und Feinstaub, Trendpfeile, Ereignis `luftwaechter_level_changed`, Filter "Nur Probleme", Tastaturkürzel.

## 0.4.0
- Ventilation timer: start a countdown for the advised time; a header pill follows you between views and a clear alert appears when time is up.
- Overview: house averages (CO₂, fine dust, temperature, humidity), a level label on every tile, a legend for the dots, and "copy house status".
- Full-screen button and deep links (`#room=<key>`), e.g. for wall tablets.
- Built-in guide when no rooms are found yet, and a clear message when the integration is missing.
- Accessibility and layout: main landmark and live status, top-aligned tiles, print-friendly layout.
- New action `luftwaechter.refresh` and downloadable diagnostics for bug reports.
- GitHub page: contents list, how-it-works diagram, FAQ, wall tablet tips, SECURITY, CODE_OF_CONDUCT, CODEOWNERS, Dependabot for workflow updates.
- DE: Lüftungs-Timer, Hausdurchschnitt und Stufen-Label auf den Kacheln, Vollbild und Direktlinks, Einstiegshilfe ohne Räume, Aktion `luftwaechter.refresh`, Diagnosedaten, überarbeitete GitHub-Seite.

## 0.3.1
- Fix: the panel now follows each user's own language (profile setting) instead of the Home Assistant system language. The sensor carries every text in English and German, so one household can use both.
- DE: Korrektur: Das Panel folgt jetzt der Sprache des jeweiligen Benutzers (Profil) statt der Systemsprache von Home Assistant. Alle Texte gibt es auf Englisch und Deutsch.

## 0.3.0
- Overview starts with a "Do now" list: which rooms need attention, click to open the room.
- Every tile shows four indicator dots (CO₂, fine dust, temperature, humidity) coloured by level.
- Text size switch (Aa) for wall tablets, remembered per browser.
- Warning banner when the data is older than 10 minutes; the "updated" time keeps ticking.
- History charts: 6 h, 24 h and 7 day ranges; "Copy status" button in the room view.
- GitHub page: new README with screenshots and "add to HACS" button, issue and pull request templates, CONTRIBUTING, brand logo, and an automatic release workflow.
- DE: Übersicht mit "Jetzt tun", Indikator-Punkte auf den Kacheln, Textgröße, Warnung bei veralteten Daten, Verlauf 6 h / 24 h / 7 Tage, Status kopieren, neue GitHub-Seite.

## 0.2.0
- Room view redesigned: status icon and badge follow the room level (no more green check on a poor room), a "What stands out" list names the problem readings with their limits.
- Readings show a gauge bar with the good / fair / poor zones and a marker.
- New 24 h history chart per reading (CO₂, fine dust, temperature, humidity) with limit zones and hover/touch readout.
- Built-in help: what each reading means, typical causes of bad values and what helps (German and English).
- Devices grouped with state text (on/off, heating, position), open/stop/close for blinds, duplicate names resolved.
- Tiles sort worst-first (or A–Z), the panel remembers your last room, arrow keys / buttons switch rooms, Esc goes back, two-column layout on wide screens, "updated" time in the header.
- DE: Raumansicht neu: Status folgt dem Raumwert, Auffälligkeiten mit Grenzwerten, Skalen, 24-h-Verlauf, Hilfe mit Ursachen, Geräte mit Status und Rollo-Steuerung, Sortierung, Pfeiltasten.

## 0.1.1
- Room tiles now show which reading is the problem (for example "Fine dust: 118 µg/m³") instead of just a red border.
- Panel language follows the integration language, so the header and tiles are no longer mixed German and English.
- Device buttons: no more config/diagnostic entities and no relay switches unless you label them `airguard`.
- Outside temperature no longer shows "-0"; missing humidity is hidden.
- Entity IDs are plain `sensor.luftwachter_<room>` (no area prefix).
- DE: Kacheln zeigen den auffälligen Messwert, Panel-Sprache einheitlich, weniger Geräte-Knöpfe, "-0" behoben, einfachere Entity-IDs.

## 0.1.0
- First version: finds rooms from your Home Assistant areas and rates CO₂, fine dust, temperature and humidity (same limits as the Luftwächter Windows widget).
- One sensor per room plus a house sensor with ventilation and window advice, outside weather hints and rain-soon warning.
- Sidebar panel "Luftwächter" for all household users: room overview, room details, device buttons, German and English.
- DE: Erste Version: Räume aus den Bereichen, gleiche Grenzwerte wie das Windows-Widget, Sensor je Raum, Lüftungsempfehlung, Seitenleisten-Panel für alle Nutzer, Deutsch und Englisch.
