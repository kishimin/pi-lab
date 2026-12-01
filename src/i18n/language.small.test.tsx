import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import { LanguageProvider } from "./language-provider";
import { useLanguage } from "./language-context";
import { Header } from "../components/header";
import { Links } from "../features/pi-loop/components/links";
import { MessageResult } from "../features/pi-message/components/message-result";
import { RouterContents } from "../app/router/router";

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

test("言語を変更しても共有リンクを保ち、結果を選択言語で読める", async () => {
  const user = userEvent.setup();
  render(<LanguageProvider><Example /><MessageResult message="πでは伝わりません" shareUrl="https://example.com/pi-message/shared#result=2" onClickRetryButton={() => {}} /></LanguageProvider>);
  await user.click(screen.getByRole("button", { name: "English" }));
  expect(screen.getByRole("heading", { name: "It did not get through using π." })).toBeVisible();
  expect(screen.getByRole("textbox", { name: "Share link" })).toHaveValue("https://example.com/pi-message/shared#result=2");
});

test("英語で入力が空の場合は英語でエラーを案内する", async () => {
  const user = userEvent.setup();
  render(<LanguageProvider><MemoryRouter initialEntries={["/pi-message"]}><RouterContents /></MemoryRouter></LanguageProvider>);
  await user.click(screen.getByRole("button", { name: "English" }));
  await user.click(screen.getByRole("button", { name: "Send with π" }));
  expect(screen.getByText("Please enter a message.")).toBeVisible();
});

test("英語で文字数上限を超えると英語でエラーを案内する", async () => {
  const user = userEvent.setup();
  render(<LanguageProvider><MemoryRouter initialEntries={["/pi-message"]}><RouterContents /></MemoryRouter></LanguageProvider>);
  await user.click(screen.getByRole("button", { name: "English" }));
  await user.type(screen.getByRole("textbox", { name: "Message" }), "a".repeat(201));
  expect(screen.getByText("Please enter no more than 200 characters.")).toBeVisible();
});

test("英語でプライバシーポリシーとアクセス解析の説明を読める", async () => {
  const user = userEvent.setup();
  render(<LanguageProvider><MemoryRouter initialEntries={["/privacy"]}><RouterContents /></MemoryRouter></LanguageProvider>);
  await user.click(screen.getByRole("button", { name: "English" }));
  expect(screen.getByRole("heading", { name: "Privacy Policy" })).toBeVisible();
  expect(screen.getByRole("heading", { name: "Analytics" })).toBeVisible();
});
