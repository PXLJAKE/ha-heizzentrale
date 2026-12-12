# Hausansicht

![Hausansicht dunkel](assets/hausansicht-tablet-dunkel.webp){ loading=lazy }

## Wo finde ich sie

- **Seitenleiste**: Der Eintrag **Heizzentrale** zeigt die Ansicht als ganze
  Seite.
- **Dashboard**: Karte hinzufügen und nach **Heizzentrale** suchen, oder von
  Hand:

```yaml
type: custom:heizzentrale-house-card
```

Mit mehreren Anlagen wählst du im Karteneditor, welche gezeigt wird.

## Aufbau

- Oben das Haus mit einem Abschnitt je Stockwerk, darunter die grüne
  Erdlinie, der Keller und der **Heizraum**.
- Jeder Strang hat eine Farbe. Die Leitungen laufen vom Strang zu seinen
  Räumen. Punkte bewegen sich, solange der Strang offen ist.
- Eine Raumkachel zeigt Isttemperatur, Solltemperatur und Preset. Eine
  Flamme heißt, dass der Raum gerade heizt, ein Fenstersymbol, dass ein
  Fenster offen ist.

## Etwas anklicken

Ein Klick auf Kessel, Puffer, Pumpengruppe oder Strang öffnet eine
Erklärung in einfachen Worten.

Ein Klick auf einen Raum öffnet das Raumfenster:

![Raumfenster](assets/raum-angeklickt.webp){ loading=lazy }

Dort stellst du die Solltemperatur, wählst ein Preset oder schaltest die
Heizung im Raum aus. Das wirkt direkt auf das Thermostat, so als würdest du
es in Home Assistant bedienen. Unter **Plan** steht, was Zeitplan,
Abwesenheit oder Ofen für diesen Raum gerade vorsehen.

### Temperaturen für Komfort, Eco und Schlafen

Auf den Presets steht, wie warm sie den Raum machen. Das kleine Zahnrad
daneben öffnet ein Fenster, in dem du diese Temperaturen für den Raum
änderst:

![Temperaturen der Presets anpassen](assets/raum-temperaturen.webp){ loading=lazy }

Mit Plus und Minus stellst du jede Temperatur ein, geänderte Werte sind
farbig. Erst **Speichern** schreibt sie in das Thermostat, **Abbrechen**
lässt alles, wie es war. Die Werte gelten nur für diesen Raum. Ein Zeitplan,
der „Komfort“ stellt, bringt den Raum danach auf die neue Temperatur.

Das Zahnrad erscheint nur, wenn das Thermostat die Temperaturen seiner
Presets als einstellbare Zahlen anbietet. Better Thermostat tut das. Bei
anderen Thermostaten stellst du die Presets weiter dort ein, wo du es bisher
getan hast.

## Ein ganzes Stockwerk auf einmal

Ein Klick auf den Namen eines Stockwerks, erkennbar am kleinen
Regler-Symbol, öffnet ein Fenster für alle Räume dieses Stockwerks:

![Ganzes Stockwerk schalten](assets/stockwerk.webp){ loading=lazy }

- Ein **Modus** wie Komfort, Eco oder Schlafen gilt sofort für alle Räume,
  deren Thermostat ihn anbietet. Räume, die ausgeschaltet sind, bleiben aus.
- **Alle aus** schaltet die Heizung in jedem Raum des Stockwerks aus,
  **Alle an** schaltet sie wieder ein.
- Darunter steht je Raum, was gerade gilt. So siehst du gleich, ob alle
  Thermostate mitgemacht haben.

Das wirkt wie im Raumfenster direkt auf die Thermostate. Sind Zeitpläne
oder Regeln scharf geschaltet, stellen sie die Räume bei ihrem nächsten
Wechsel wieder um.

## Haus anordnen

Der Stift oben rechts startet den Bearbeitungsmodus.

![Haus anordnen](assets/haus-anordnen.webp){ loading=lazy }

- **Räume verschieben**: mit der Maus ziehen, am Handy am Griff ⠿ ziehen,
  oder die Pfeile nutzen. Du kannst einen Raum auch in ein anderes Stockwerk
  ziehen. Er folgt dann den Zeitplänen dieses Stockwerks.
- **Fertig** beendet den Modus. Die Anordnung gilt für alle Nutzer.

## Zusätzliche Fühler

Im Bearbeitungsmodus hat jede Kachel die Schaltfläche **+ Fühler**. Damit
hängst du weitere Sensoren an einen Raum oder ein Teil im Heizraum, zum
Beispiel Luftfeuchte im Bad oder die Flammraumtemperatur am Kessel. Eine
kurze Beschriftung ist optional.

## Einstellungen

Das Zahnrad öffnet die Einstellungen: Einrichtung, Betriebsmodus, Sprache,
[Zeitpläne](zeitplaene.md), [Abwesenheit](abwesenheit.md), [Öfen](oefen.md)
und eine Übersicht aller Teile mit Hinweisen, wo noch etwas fehlt.

![Einstellungen](assets/einstellungen.webp){ loading=lazy }

### Stränge und Räume

Die Räume stehen sortiert unter ihrem Strang. Ein Tipp auf den Strang klappt
seine Räume auf oder zu, so bleibt die Liste auch mit vielen Räumen kurz.
Räume ohne Strang sammelt die Gruppe **Ohne Strang**. Fehlt irgendwo etwas,
ist der Strang von Anfang an aufgeklappt und nennt die Zahl der Hinweise.

![Stränge und Räume](assets/teile.webp){ loading=lazy }

!!! note "Die Liste in Home Assistant"
    Unter **Geräte & Dienste**, **Heizzentrale** listet Home Assistant alle
    Teile in einer Reihe nach dem Alphabet. Diese Liste gehört zu Home
    Assistant, eine Integration kann sie nicht gruppieren. Die sortierte
    Übersicht findest du deshalb hier in den Einstellungen.
