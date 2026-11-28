import { useState } from "react";
import { Layout } from "../../components/layout";
import { differenceFromPi, matchingDecimalDigits, orderByAccuracy } from "./approximations";

const approximations = [
  {
    label: "3.14",
    value: 3.14,
    background: "πを小数第2位まで表した、おなじみの近似値です。計算しやすい一方、πより少し小さい値です。",
  },
  {
    label: "22 / 7",
    value: 22 / 7,
    background: "アルキメデスは円に内接・外接する多角形を使い、πが22 / 7より小さいことを示しました。",
  },
  {
    label: "355 / 113",
    value: 355 / 113,
    background: "中国の数学者・祖沖之は、355 / 113という精度の高い近似値を示しました。小数第6位までπと一致します。",
  },
];

export const PiApproximationPage = () => {
  const [sort, setSort] = useState("original");
  const [open, setOpen] = useState<string[]>([]);
  const orderedValues = orderByAccuracy(approximations.map((item) => item.value));
  const items = sort === "accuracy"
    ? approximations.toSorted((a, b) => orderedValues.indexOf(a.value) - orderedValues.indexOf(b.value))
    : approximations;

  const toggle = (label: string) => {
    setOpen((previous) => previous.includes(label) ? previous.filter((item) => item !== label) : [...previous, label]);
  };

  return (
    <Layout title={undefined}>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 text-[#1f2138]">
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">πの近似値図鑑</h1>
        <p className="mb-8 text-[#61667a]">近似値とπとの差を比べてみましょう。</p>
        <label className="font-semibold">並び替え{" "}
          <select className="rounded border p-2" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="original">掲載順</option>
            <option value="accuracy">精度順</option>
          </select>
        </label>
        <ul aria-label="πの近似値" className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item.label} className="rounded-xl bg-[#f6f6fa] p-4">
              <h2 className="text-lg font-bold">{item.label}</h2>
              <p className="text-sm text-[#61667a]">差 約 {differenceFromPi(item.value).toFixed(differenceFromPi(item.value) < 0.000001 ? 9 : 8)}</p>
              <label className="block text-sm">πと一致する小数の桁数 {matchingDecimalDigits(item.value)}桁
                <progress className="ml-2" max={6} value={matchingDecimalDigits(item.value)} />
              </label>
              <button type="button" className="mt-2 text-[#004a6e] underline" aria-expanded={open.includes(item.label)} onClick={() => toggle(item.label)}>
                {item.label} の{open.includes(item.label) ? "詳細を閉じる" : "詳細を見る"}
              </button>
              {open.includes(item.label) && <p className="mt-3">{item.background}</p>}
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
};
