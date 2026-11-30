import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import { LanguageProvider } from "./language-provider";
import { useLanguage } from "./language-context";
import { Header } from "../components/header";
import { Links } from "../features/pi-loop/components/links";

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

test("英語を選ぶとメッセージ画面への案内が英語になる", async () => {
  const user = userEvent.setup();
  render(<LanguageProvider><MemoryRouter><Header /><Links /></MemoryRouter></LanguageProvider>);
  await user.click(screen.getByRole("button", { name: "English" }));
  expect(screen.getByRole("link", { name: "Say it with π" })).toBeVisible();
});
