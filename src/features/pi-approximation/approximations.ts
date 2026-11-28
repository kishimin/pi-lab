export const differenceFromPi = (value: number) => Math.abs(value - Math.PI);

export const orderByAccuracy = (values: number[]) =>
  values.toSorted((left, right) => differenceFromPi(left) - differenceFromPi(right));
