export const getPiDayMessage = (date: Date): string | null => {
  const month = date.getMonth();
  const day = date.getDate();
  if ((month === 2 && day === 14) || (month === 6 && day === 22)) return "今日はπの日です";
  if (month === 5 && day === 28) return "今日はτの日です";
  return null;
};
