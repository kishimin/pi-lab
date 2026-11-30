import { Link } from "react-router";
import { paths } from "../types/page-texts";
import { useLanguage } from "../i18n/language-context";
import { messages } from "../i18n/messages";

export const Footer = () => {
  const { language } = useLanguage();
  const text = messages[language];
  return (
    <footer className={"mt-auto bg-[#7cc7e8] px-4 py-2 text-center"}>
      <nav aria-label={text.footer} className={"flex flex-wrap items-center justify-center gap-x-4 gap-y-2"}>
        <a className={"underline"} href={"https://docs.google.com/forms/d/e/1FAIpQLSfLJwKfm5KNU8FC44eO5qQuoWCp0mEiMNW5vveZC0OXtXLnPw/viewform"}>
          {text.contact}
        </a>
        <Link className={"underline"} to={paths.privacy}>
          {text.privacy}
        </Link>
      </nav>
      <h3>{"© kishimin 2026"}</h3>
    </footer>
  );
};
