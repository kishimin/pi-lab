import { Layout } from "../../../components/layout";
import { useLanguage } from "../../../i18n/language-context";
import { messages } from "../../../i18n/messages";

export const PrivacyPage = () => {
  const { language } = useLanguage();
  const text = messages[language];
  return (
    <Layout title={text.privacy}>
      <main className={"mx-auto w-full max-w-3xl flex-1 space-y-8 px-6 py-10 leading-relaxed"}>
        <p>{text.privacyIntro}</p>
        <section className={"space-y-3"}>
          <h2 className={"text-xl font-bold"}>{text.analytics}</h2>
          <p>{text.analyticsBody}</p>
          <p><a className={"underline"} href={`https://support.google.com/analytics/answer/6004245?hl=${language}`}>{text.googleDetails}</a></p>
        </section>
        <section className={"space-y-3"}>
          <h2 className={"text-xl font-bold"}>{text.privacyChanges}</h2>
          <p>{text.privacyChangesBody}</p>
        </section>
      </main>
    </Layout>
  );
};
