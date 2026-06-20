const inputPattern = /^([+-]?[0-9]*\.?[0-9]+)(px)$/;

export default function pxToRem(input) {
  const match = input.match(inputPattern);

  if (!match) {
    throw new Error(`pxToRem: ${input} is an invalid input.`);
  }

  const [, value, unit] = match;
  const divider = unit === "px" ? 16 : 1;

  return `${Number(value) / divider}rem`;
}
