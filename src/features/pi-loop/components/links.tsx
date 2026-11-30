import { Link } from "react-router";
import { paths } from "../../../types/page-texts";
import { useLanguage } from "../../../i18n/language-context";
import { messages } from "../../../i18n/messages";

export const Links = () => {
  const { language } = useLanguage();
  return (
    <ul className={"text-center"}>
      <li>
        <Link className={"text-xl"} to={paths.piMessage}>
          {messages[language].messageTitle}
        </Link>
      </li>
    </ul>
  );
};
