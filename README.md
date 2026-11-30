# Saisonplan Niklas Brückler · BB Sports Management

Wochenkalender 01.09.2026 – 31.08.2027 für Niklas Brückler (#39, Torhüter, Kiekko-Espoo U16) mit Spielen, Goalie-Statistik, wöchentlichen Eistrainings, Trainingsphasen, Tagesfokus, Trainingsprogramm, Belastung (RPE × Minuten) und Wochennotizen. Läuft als statische Seite auf GitHub Pages, ohne Claude. Gleiche Technik wie die Kalender von Leo Woborsky und Lucas Fritz; alle teilen sich ein Supabase-Projekt, getrennt über die `planId`.

## 1. Online stellen (GitHub Pages)

Repository → **Settings → Pages** → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save. Nach 1–2 Minuten: `https://seppo-glitch.github.io/niklas-saisonplan/`.

Das Repository ist öffentlich. Spielplan und Name sind damit öffentlich einsehbar; die Seite ist für Suchmaschinen gesperrt. Niklas' Einträge liegen nie im Repository, sondern in Supabase.

## 2. Speichern und Bearbeitungs-Code

Plan-ID `niklas-bruckler-2026-27` im Supabase-Projekt „Leo Kalender“. Jeder mit dem Link sieht den Plan, bearbeiten kann nur, wer den **Bearbeitungs-Code** kennt (gesetzt, steht bewusst nicht hier).

**Code ändern** (Supabase → SQL Editor, mind. 10 Zeichen):

```sql
update public.plans
set edit_code_hash = extensions.crypt('NEUER-CODE', extensions.gen_salt('bf'))
where plan_id = 'niklas-bruckler-2026-27';
```

Alle Geräte mit dem alten Code werden gesperrt. Nach 10 falschen Codes in 15 Minuten ist Bearbeiten für 15 Minuten gesperrt.

⚠️ Niklas ist minderjährig und alles Eingetragene ist für jeden mit dem Link sichtbar: **keine Trainingshallen, Adressen, Verletzungs-, Gesundheits- oder Schuldetails** eintragen. Nur privat machen: in `plans` `is_public` auf `false` setzen (dann sieht nur, wer den Code hat).

## 3. Eistrainings (jede Woche gleich)

Unter **Planung anpassen → Eistrainings** einmal eintragen: Wochentag, Beginn, Ende, Zeitraum (ab/bis) und Bezeichnung (z. B. „Teamtraining“, „Torwarttraining“). Das Training erscheint dann jede Woche im Kalender und in der Ansicht „Heute“, außer in Urlaubsblöcken.

- **Zeiten ändern sich ab einem Datum:** beim alten Eintrag das „bis“-Datum setzen, neuen Eintrag ab dem Folgetag anlegen. So bleiben vergangene Wochen korrekt.
- **Einzelner Termin fällt aus:** im Tag „fällt aus“ anhaken (durchgestrichen, zählt nicht mehr in „Eistrainings“ der Woche).
- **Zusätzliches Training:** im Tag unter Fokus/Trainingsprogramm eintragen.

## 4. Spiele und Goalie-Statistik

- **Teams:** K-Espoo Ch (bis 01.11. U16 Mestis, karsintasarja, lohko 1; seit 15.11. U16 Suomi-sarja, lohko 1) und K-Espoo U16 Mestis (Einsätze als Aushilfe).
- **Spielplan:** alle künftigen Spiele von K-Espoo Ch. Spiele der U16-Mestis-Mannschaft erscheinen nur, wenn Niklas im Spielbericht stand. Vergangene Spiele bleiben nur stehen, wenn er im Spielbericht stand (Start, Einwechslung oder Backup).
- **Automatischer Import:** Supabase-Funktion `sync-leijonat-niklas` liest den offiziellen Spielbericht im Leijonat-Tulospalvelu und trägt Ergebnis, Einsatz, Schüsse, Saves, Gegentore, Eiszeit, Entscheidung (NHL-Regel) und Shutout ein. Läuft täglich um 23:55, 01:45 und 09:15 Uhr finnischer Zeit. Neue Teilserien (Jatkosarja, Ristiinkarsinta, Playoffs) findet die Funktion selbst.
- Achtung Namensgleichheit: Mitspieler RÄBINÄ Niklas ist ebenfalls Torhüter; der Import gleicht deshalb Nach- **und** Vorname ab.
- **Manuell** (Testspiele, Turniere): in der Spielkarte eintragen. Saves = Schüsse − Gegentore, wenn leer.
- **Saisonbilanz** getrennt für Ch, U16 Mestis und gesamt.
- Manuell nachladen: `select public.trigger_leijonat_sync_niklas(true);` im SQL Editor.

## 5. Phasen

Standard: Saison 01.09.2026–15.04.2027, Urlaub 16.–30.04., Sommertraining Mai–Juli, Eis-Vorbereitung August. Anpassen unter „Planung anpassen“. Phasen und Eistrainings zu ändern friert den Liga-Spielplan nicht ein; nur Änderungen unter „Spiele bearbeiten“ tun das (dann erscheint „Mit Liga abgleichen“).

## 6. Pflege

- **Spielerangaben, Standardphasen, Gegnerliste:** `plan.js`.
- **Vereinslogos:** als `logos/KÜRZEL.png` hochladen (Kürzel aus `plan.js → teams`). Fehlt eine Datei, erscheint das Kürzel.
- **Neue Saison:** in `supabase/functions/sync-leijonat-niklas/index.ts` `season` (2028 = Saison 2027/28), `from`/`to`, Level-IDs (U16: 89/90; U18 ab nächster Saison anders!) und Team-Kürzel anpassen; in `plan.js` Zeitraum und `schedule`-Link.

## 7. Handy und PDF

Seite in Safari/Chrome öffnen → „Zum Home-Bildschirm“. „Drucken / PDF“ druckt die aktuelle Woche auf A4 quer.
