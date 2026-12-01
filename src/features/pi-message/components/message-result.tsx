import { useState } from "react";
import { useLanguage } from "../../../i18n/language-context";
import { messages } from "../../../i18n/messages";
import { resultMessages } from "../utils/pi-message";

type Props = {
  message: string;
  onClickRetryButton: () => void;
  shareUrl?: string;
};

export const MessageResult = ({ message, onClickRetryButton, shareUrl }: Props) => {
  const { language } = useLanguage();
  const text = messages[language];
  const resultIndex = resultMessages.findIndex((item) => item === message);
  const displayedMessage = resultIndex >= 0 ? text.results[resultIndex] : message;
  const [copyStatus, setCopyStatus] = useState<"copied" | "copyFailed" | null>(null);

  const copyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("copyFailed");
    }
  };

  const shareLink = async () => {
    if (!shareUrl || !navigator.share) return;
    try {
      await navigator.share({ title: text.messageTitle, url: shareUrl });
    } catch {
      // Sharing can be cancelled; the copyable link remains available.
    }
  };

  return (
    <section aria-label={text.result} className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-6 text-center sm:p-8">
      <h2>{displayedMessage}</h2>
      {shareUrl && (
        <>
          <button type="button" className="rounded bg-[#7cc7e8] px-4 py-2 shadow" onClick={() => void copyLink()}>
            {text.copy}
          </button>
          <label className="w-full max-w-lg">{text.shareLink}<input className="w-full rounded border p-2" readOnly value={shareUrl} onFocus={(event) => event.currentTarget.select()} /></label>
          <p role="status">{copyStatus && text[copyStatus]}</p>
          {typeof navigator.share === "function" && <button type="button" onClick={() => void shareLink()}>{text.share}</button>}
          <a href={`https://twitter.com/intent/tweet?${new URLSearchParams({ url: shareUrl })}`} target="_blank" rel="noopener noreferrer">{text.shareX}</a>
        </>
      )}
      <button type="button" className="rounded bg-[#7cc7e8] px-4 py-2 shadow" onClick={onClickRetryButton}>
        {text.retry}
      </button>
    </section>
  );
};
