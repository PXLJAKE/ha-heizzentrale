// The week editor of Schedule Painter under Heizzentrale's own element name.
//
// The vendored element is used as it is. A subclass with its own name makes
// sure Heizzentrale always runs the version it was built with, whatever a
// separately installed Schedule Painter registers, and lets a few texts say
// what a block means here: outside the blocks the base of the schedule applies.

import { css, type PropertyValues } from "lit";
import { langOf, type Translate } from "./vendor/schedule-painter/i18n";
import { SchedulePainterEditor } from "./vendor/schedule-painter/schedule-painter-editor";
import { editorStyles } from "./vendor/schedule-painter/styles";

const TEXTS: Record<"de" | "en", Record<string, string>> = {
  de: {
    why_block:
      "In dieser Zeit stellt der Plan die Räume auf {value}. Außerhalb der Blöcke gilt, was unten gewählt ist.",
    why_value: "{value}",
    tpl_empty: "Leer",
  },
  en: {
    why_block:
      "During this time the schedule sets the rooms to {value}. Outside the blocks the choice below applies.",
    why_value: "{value}",
    tpl_empty: "Empty",
  },
};

type Marked = Translate & { heizzentrale?: string };

export class HeizzentraleWeekEditor extends SchedulePainterEditor {
  static styles = [
    ...editorStyles,
    css`
      :host {
        /* Solid, because card backgrounds of some themes are see-through. */
        --wp-surface: color-mix(
          in srgb,
          var(--primary-text-color) 7%,
          var(--primary-background-color, #fff)
        );
      }
    `,
  ];

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    // The element keeps its translator in a private field and renews it when
    // the language changes; put Heizzentrale's texts in front of it each time.
    const self = this as unknown as { _t: Marked };
    if (self._t.heizzentrale === this.lang) return;
    const original = self._t;
    const own = TEXTS[langOf(this.lang)];
    const translate: Marked = (key, vars) => {
      let text = own[key];
      if (text === undefined) return original(key, vars);
      for (const [name, value] of Object.entries(vars ?? {})) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
      return text;
    };
    translate.heizzentrale = this.lang;
    self._t = translate;
  }
}

if (!customElements.get("heizzentrale-week-editor")) {
  customElements.define("heizzentrale-week-editor", HeizzentraleWeekEditor);
}
