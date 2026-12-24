import { useEffect, useState } from "react";
import { LangContext, initialLang, translate } from "../i18n.js";

export default function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translate(lang, "meta.title");
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // storage blocked: the choice still applies for this visit
    }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
