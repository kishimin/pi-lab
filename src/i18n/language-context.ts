import { createContext, useContext } from "react";

export type Language = "ja" | "en";
export const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: "ja",
  setLanguage: () => {},
});
export const useLanguage = () => useContext(LanguageContext);
