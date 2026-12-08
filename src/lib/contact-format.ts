/** Presentation only: keep stored numbers and clipboard contents unchanged. */
export function formatAccountNumber(bank: string, number: string): string {
  const digits = number.replace(/\D/g, "");
  const groups = bank === "신한은행" && digits.length === 12
    ? [3, 3, 6]
    : bank === "기업은행" && digits.length === 14
      ? [3, 6, 2, 3]
      : bank === "국민은행" && digits.length === 14
        ? [6, 2, 6]
        : null;
  if (!groups) return number;
  let offset = 0;
  return groups.map((length) => {
    const group = digits.slice(offset, offset + length);
    offset += length;
    return group;
  }).join("-");
}