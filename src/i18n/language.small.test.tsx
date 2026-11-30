import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { LanguageProvider } from "./language-provider";
import { useLanguage } from "./language-context";

const Example = () => {
  const { language, setLanguage } = useLanguage();
  return <><p>{language === "ja" ? "日本語" : "English"}</p><button onClick={() => setLanguage("en")}>English</button></>;
};

test("言語を切り替えると現在の表示が更新される", async () => {
  const user = userEvent.setup();
  render(<LanguageProvider><Example /></LanguageProvider>);
  await user.click(screen.getByRole("button", { name: "English" }));
  expect(screen.getByText("English", { selector: "p" })).toBeVisible();
});
