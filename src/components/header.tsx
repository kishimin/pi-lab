import { Link } from "react-router";
import logoImage from "../assets/pi-lab-logo.svg";
import { paths } from "../types/page-texts";
import { useLanguage } from "../i18n/language-context";
import { messages } from "../i18n/messages";

export const Header = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <header className={"flex flex-wrap items-center gap-2 bg-[#7cc7e8] px-4"}>
      <Link to={paths.index}>
        <h2 className={"-translate-y-0.5 text-2xl font-bold md:text-4xl"}>
          {messages[language].brand}
        </h2>
      </Link>
      <img
        src={logoImage}
        alt={"pi-lab-logo-image"}
        className={"w-1/5 translate-y-0.5 md:h-16 md:w-auto"}
      />
      <nav aria-label="Language" className="ml-auto flex gap-2 text-sm">
        <button type="button" lang="ja" aria-pressed={language === "ja"} onClick={() => setLanguage("ja")}>日本語</button>
        <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
      </nav>
    </header>
  );
};
