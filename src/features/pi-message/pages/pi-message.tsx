import { useForm } from "react-hook-form";
import { type PageType, type PiMessageInputSchema } from "../types/pi-message";
import { zodResolver } from "@hookform/resolvers/zod";
import { piMessageInputSchema } from "../schemas/pi-message";
import { Progress } from "../components/progressing-message";
import { useEffect, useState } from "react";
import { MessageResult } from "../components/message-result";
import { generateMessageResult } from "../utils/pi-message";
import { getPiDayMessage } from "../utils/pi-day";
import { createShareUrl, readSharedResult } from "../utils/share-result";
import { Layout } from "../../../components/layout";
import { paths } from "../../../types/page-texts";
import { Navigate, useLocation } from "react-router";
import { useLanguage } from "../../../i18n/language-context";
import { messages } from "../../../i18n/messages";

export const PiMessagePage = () => {
  const { language } = useLanguage();
  const text = messages[language];
  const { hash } = useLocation();
  const [sharedResult] = useState(() => readSharedResult(hash));
  const [result, setResult] = useState<string | null>(sharedResult);
  const [pageType, setPageType] = useState<PageType>(sharedResult ? "result" : "input");
  const [progress, setProgress] = useState<{ variant: "standard" | "search"; dayMessage: string | null }>({ variant: "standard", dayMessage: null });

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<PiMessageInputSchema>({
    resolver: zodResolver(piMessageInputSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (pageType === "progress") {
      const timer = setTimeout(() => {
        setPageType("result");
      }, 2000);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [pageType]);

  const onSubmit = () => {
    setResult(generateMessageResult());
    setProgress({ variant: Math.random() <= 0.5 ? "standard" : "search", dayMessage: getPiDayMessage(new Date()) });
    setPageType("progress");
  };

  const onClickRetryButton = () => {
    reset();
    setResult(null);
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    setPageType("input");
  };

  if (sharedResult !== null) return <Navigate to={`${paths.sharedMessage}${hash}`} replace />;

  const messageInputStateClassName = errors.message
    ? "border-red-600 hover:border-red-700 focus:border-red-600 focus:ring-red-100"
    : "border-slate-300 hover:border-slate-400 focus:border-sky-500 focus:ring-sky-100";

  switch (pageType) {
    case "input":
      return (
        <Layout title={text.messageTitle}>
          <main
            className={
              "flex flex-1 items-center justify-center px-4 py-6 sm:p-8"
            }
          >
            <form
              className={"flex w-full max-w-sm flex-col items-center"}
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                void handleSubmit(onSubmit)(e);
              }}
            >
              <div className={"flex w-full flex-col gap-2"}>
                <label
                  htmlFor={"message"}
                  className={errors.message ? "text-red-600" : undefined}
                >
                  {text.message}
                </label>
                <input
                  id={"message"}
                  className={
                    `w-full rounded-xl border bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition-colors focus:ring-4 ${messageInputStateClassName}`
                  }
                  {...register("message")}
                />
                {errors.message && (
                  <p className={"text-red-600"}>{errors.message.type === "too_big" ? text.tooLong : text.required}</p>
                )}
              </div>

              <button
                className={"mt-6 rounded bg-[#7cc7e8] px-4 py-2 shadow"}
              >
                {text.send}
              </button>
            </form>
          </main>
        </Layout>
      );

    case "progress":
      return <Progress variant={progress.variant} dayMessage={progress.dayMessage} />;

    case "result":
      return (
        <Layout title={text.messageTitle}>
          <MessageResult
            message={result ?? "πでは伝わりません"}
            shareUrl={createShareUrl(new URL(paths.sharedMessage, window.location.origin).toString(), result ?? "πでは伝わりません")}
            onClickRetryButton={onClickRetryButton}
          />
        </Layout>
      );
  }
};
