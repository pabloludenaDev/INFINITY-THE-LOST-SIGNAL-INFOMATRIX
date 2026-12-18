import es from "./locales/es.js";
import en from "./locales/en.js";
import pt from "./locales/pt.js";
import { MISSION_IDS } from "../save/saveSchema.js";

const LOCALES = Object.freeze({ es, en, pt });

export class Localization {
  constructor(language = "es") {
    this.setLanguage(language);
  }

  setLanguage(language) {
    if (!Object.hasOwn(LOCALES, language)) throw new RangeError(`Unsupported language: ${language}`);
    this.language = language;
    this.messages = LOCALES[language];
  }

  t(key) {
    const parts = key.split(".");
    let value = this.messages;
    for (const part of parts) {
      if (value !== null && typeof value === "object" && Object.hasOwn(value, part)) {
        value = value[part];
      } else {
        throw new Error(`Missing locale key "${key}" for "${this.language}".`);
      }
    }
    return value;
  }

  missionText(missionId, field) {
    if (!MISSION_IDS.includes(missionId)) throw new RangeError(`Unknown mission "${missionId}".`);
    return this.t(`gameplay.missions.${missionId}.${field}`);
  }

  get availableLanguages() {
    return Object.keys(LOCALES);
  }
}
