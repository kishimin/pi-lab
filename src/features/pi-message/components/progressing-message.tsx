import { useLanguage } from "../../../i18n/language-context";
import { messages } from "../../../i18n/messages";

type Props = {
  variant?: "standard" | "search";
  dayMessage?: string | null;
};

export const Progress = ({ variant = "standard", dayMessage = null }: Props) => {
  const { language } = useLanguage();
  const text = messages[language];
  const displayedDay = dayMessage === messages.ja.piDay ? text.piDay : dayMessage === messages.ja.tauDay ? text.tauDay : dayMessage;
  return (
    <main
      className={
        "flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center text-4xl font-bold"
      }
    >
      <h3 className={variant === "search" ? "break-all motion-safe:animate-bounce" : "break-all motion-safe:animate-pulse"}>
        {"3.14159265358979323846264338327950288419716939937510..."}
      </h3>
      <h3>{variant === "search" ? text.search : text.progress}</h3>
      {displayedDay && <p className="text-xl">{displayedDay}</p>}
    </main>
  );
};

