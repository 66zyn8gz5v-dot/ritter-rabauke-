# Ritter-Rabauke

Ein buntes Pixel-Abenteuer im Mittelalter mit 40 Leveln in zehn Welten, zwölf Bossen und drei geheimen Orten. Der Rabauke kämpft sich mit Schwert und Schild vom Dorf bis zum Drachen. `index.html` im Browser öffnen, fertig.

## Steuerung

- Laufen: A und D, Springen: W oder Leertaste
- Schwert: Mausklick oder J (dreimal hintereinander wird stärker, in der Luft auch nach unten)
- Schild: K, Umschalttaste oder Rechtsklick halten. Kurz vor dem Treffer hochreißen ist ein Konter
- Riesenschwert: R oder Mausrad-Klick, sobald der Heldenmut voll ist
- Aus der Schmiede: Schwertwirbel (Q), Armbrust (E), Schildwurf (F), Lanzenritt auf dem fliegenden Pferd (C), Babydrache Flämmchen
- Handy und Tablet: Knöpfe erscheinen von allein

## Was es sonst noch gibt

- Rüstkammer: Jeder Boss lässt einen Helm mit eigener Fähigkeit fallen
- Zeitrennen mit Medaillen und dem Geist deiner Bestzeit, endloser Feldzug, Bossturnier
- Zehn goldene Schlüssel öffnen die drei geheimen Orte

## Bauen und Testen

Die Teile liegen in `src/` (Level in `level.js`, dort steht auch die Legende), die Symbole der Knöpfe zeichnet `python3 symbole.py`, `python3 bauen.py` setzt daraus `index.html` zusammen. Tests in `tests/`: `lauf.js` spielt alle Level durch, `modi.js` prüft Helme und Spielmodi, `bild.js`, `bosse.js`, `taten.js` und `handy.js` machen Bilder.

Schrift: Jersey 10, SIL Open Font License 1.1 (siehe `OFL.txt`).

Umhänge und die Bildergeschichte stehen in `src/hof.js`; `node tests/hof.js ORDNER` prüft beides und macht Bilder.
