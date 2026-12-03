# Zeitpläne

Ein Zeitplan stellt Thermostate zu festen Zeiten um. Du findest ihn unter
dem Zahnrad im Abschnitt **Zeitpläne**.

![Zeitpläne und Abwesenheit](assets/zeitplaene-abwesenheit.webp){ loading=lazy }

## Anlegen

1. **Neuer Zeitplan** wählen und einen Namen geben.
2. Den **Wochenplan** zeichnen, siehe unten.
3. Unter **Gilt für** Stockwerke oder einzelne Räume antippen.
4. **Speichern**. Vorher wird nichts übernommen.

## Wochenplan zeichnen

Ein neuer Zeitplan öffnet als Wochenplan. Jeder **Block** ist eine Zeit mit
einer Temperatur.

![Wochenplan zeichnen](assets/wochenplan.webp){ loading=lazy }

- **Block anlegen:** auf eine freie Stelle tippen (eine Stunde) oder darüber
  ziehen.
- **Block ändern:** antippen. Dann stellst du Von, Bis und die Temperatur
  mit Plus und Minus ein oder wählst eine der Schnellwahlen. An den Griffen
  oben und unten ziehst du Start und Ende, der ganze Block lässt sich
  verschieben. Das Raster sind 15 Minuten.
- **Tage:** Oben wählst du, ob du jeden Tag einzeln, Mo–Fr und das
  Wochenende oder die ganze Woche auf einmal zeichnest. **Kopieren**
  überträgt einen Tag auf andere, **Vorlage** setzt einen üblichen Tag ein,
  **Rückgängig** nimmt den letzten Schritt zurück.
- **Außerhalb der Blöcke** gilt, was du darunter wählst: ein Preset wie Eco,
  eine feste Temperatur oder Aus.

![Block bearbeiten](assets/wochenplan-block-handy.webp){ width=320 loading=lazy }

Die Schnellwahlen sind die Preset-Temperaturen des ersten Raums, für den der
Plan gilt, zum Beispiel „Komfort 22 °C“. Bietet das Thermostat keine an,
stehen dort Komfort 21, Eco 19 und Nacht 17 Grad.

Der Wochenplan-Editor stammt aus
[Schedule Painter](https://github.com/PXLJAKE/ha-schedule-painter) und ist in
Heizzentrale eingebaut. Du musst dafür nichts zusätzlich installieren.

## Schaltpunkte statt Wochenplan

Unter **Schreibweise** stellst du einen Zeitplan auf **Schaltpunkte** um.
Das brauchst du, wenn der Plan zwischen mehreren Presets wechseln oder Räume
ein- und ausschalten soll, denn Blöcke tragen nur Temperaturen.

![Schaltpunkte bearbeiten](assets/zeitplan-bearbeiten-handy.webp){ width=320 loading=lazy }

Jeder Schaltpunkt hat Wochentage, eine Uhrzeit und eine Aktion. Ein
Wochenplan lässt sich jederzeit in Schaltpunkte umwandeln. Zurück geht es,
solange die Schaltpunkte nur Temperaturen und höchstens eine andere Aktion
nutzen. Zeitpläne aus früheren Versionen bleiben Schaltpunkte und laufen
unverändert weiter.

## Aktionen

| Aktion | Wirkung |
| --- | --- |
| Ein Preset, etwa Komfort, Eco, Schlafen | Stellt das Preset am Thermostat. Angeboten werden die Presets deiner Thermostate. |
| An | Schaltet das Thermostat ein, ohne sonst etwas zu ändern. |
| Aus | Schaltet das Thermostat aus. |
| Temperatur | Stellt eine feste Solltemperatur. |

## Regeln

- Ein Block gilt von seinem Anfang bis zu seinem Ende, danach gilt wieder
  die Einstellung für außerhalb der Blöcke.
- Ein Schaltpunkt gilt ab seiner Uhrzeit bis zum nächsten. Die Woche läuft
  durch: Montag früh gilt noch der letzte Punkt vom Sonntag.
- Ein Zeitplan für einen **einzelnen Raum hat Vorrang** vor dem seines
  Stockwerks.
- Stellst du ein Thermostat **von Hand** um, bleibt das, bis der nächste
  Block beginnt oder endet oder der nächste Schaltpunkt kommt.
- Bietet ein Thermostat ein Preset nicht an, wird es dort ausgelassen.

## Erst ansehen, dann anwenden

Zeitpläne starten auf **Nur anzeigen**. Heizzentrale fasst dann kein
Thermostat an und schreibt im Raumfenster unter **Plan**, was sie stellen
würde. Passt das, stellst du ganz unten in den Einstellungen auf
**Anwenden**.

!!! warning "Eigene Automationen"
    Schalte Automationen ab, die dieselben Thermostate zeitlich steuern,
    bevor du auf Anwenden stellst. Sonst arbeiten beide gegeneinander.

## Offene Fenster

Hat ein Raum einen Fensterkontakt, schaltet Heizzentrale sein Thermostat
aus, sobald das Fenster länger als die Wartezeit offen ist (Standard: 2
Minuten). Beim Schließen stellt sie es wieder so, wie es vorher war. Kurzes
Stoßlüften unter der Wartezeit ändert nichts.

- Das gilt nur, wenn „Anwenden“ gewählt ist.
- Unter **Einstellungen, Offene Fenster** stellst du die Wartezeit ein oder
  schaltest die Regel ganz ab.
- Soll ein einzelner Raum nicht reagieren, nimm in seinen Einstellungen den
  Fensterkontakt heraus.

## Rechtzeitig vorheizen

Normalerweise stellt ein Schaltpunkt das Thermostat genau zur eingestellten
Uhrzeit um, und der Raum ist erst später warm. Mit **Einstellungen,
Rechtzeitig vorheizen, „Früher starten“** bedeutet die Uhrzeit: Dann soll
der Raum warm sein.

- Heizzentrale **misst**, wie schnell jeder Raum warm wird, immer wenn er
  mindestens 20 Minuten heizt und dabei mindestens 0,3 Grad wärmer wird.
  Neue Messungen fließen zu 30 Prozent in den gemerkten Wert ein.
- Aus dem Abstand zur Solltemperatur und dieser Geschwindigkeit rechnet sie
  aus, wie viele Minuten früher sie umstellen muss. Beispiel: 3 Grad fehlen,
  der Raum schafft 2 Grad pro Stunde, also 90 Minuten früher.
- Sie startet **höchstens** so viel früher, wie du einstellst (Standard:
  120 Minuten).
- Vorgeheizt wird nur in Richtung wärmer. Absenken beginnt immer genau am
  Schaltpunkt.
- Ein Raum **ohne Messwert** wird nie vorgeheizt. In den Einstellungen
  steht, welche Räume schon gemessen sind.
- Abwesenheit, ein brennender Ofen und ein offenes Fenster gehen vor.

!!! note "Heizzeiten am Kessel"
    Vorheizen bringt nur etwas, wenn dein Wärmeerzeuger zu dieser Zeit auch
    Wärme liefert. Liegt der Start vor der Heizzeit, die am Kessel
    eingestellt ist, stelle die Heizzeit dort entsprechend früher.
