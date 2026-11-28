import { Link } from "react-router";
import { paths } from "../../../types/page-texts";

export const Links = () => {
  return (
    <ul className={"text-center"}>
      <li>
        <Link className={"text-xl"} to={paths.piApproximation}>
          {"πの近似値図鑑"}
        </Link>
      </li>
      <li>
        <Link className={"text-xl"} to={paths.piMessage}>
          {"πで伝える"}
        </Link>
      </li>
      <li>
        <Link className={"text-xl"} to={paths.piReceipt}>{"πレシート"}</Link>
      </li>
    </ul>
  );
};
