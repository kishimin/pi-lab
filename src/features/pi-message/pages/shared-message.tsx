import { Navigate, useLocation, useNavigate } from "react-router";
import { Layout } from "../../../components/layout";
import { paths } from "../../../types/page-texts";
import { useLanguage } from "../../../i18n/language-context";
import { messages } from "../../../i18n/messages";
import { MessageResult } from "../components/message-result";
import { readSharedResult } from "../utils/share-result";

export const SharedMessagePage = () => {
  const { language } = useLanguage();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const result = readSharedResult(hash);

  if (result === null) return <Navigate to={paths.piMessage} replace />;

  return (
    <Layout title={messages[language].messageTitle}>
      <MessageResult message={result} onClickRetryButton={() => void navigate(paths.piMessage)} />
    </Layout>
  );
};
