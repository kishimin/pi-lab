export const differenceFromPi = (value: number) => Math.abs(value - Math.PI);

export const orderByAccuracy = (values: number[]) =>
  values.toSorted((left, right) => differenceFromPi(left) - differenceFromPi(right));

export const matchingDecimalDigits = (value: number) => {
  const digits = value.toFixed(12).split(".")[1];
  const piDigits = Math.PI.toFixed(12).split(".")[1];
  let count = 0;
  while (count < digits.length && digits[count] === piDigits[count]) count++;
  return count;
};
