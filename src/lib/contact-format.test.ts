import { describe, expect, it } from "vitest";
import { formatAccountNumber } from "./contact-format";
import { GROOM_ACCOUNTS, BRIDE_ACCOUNTS, GROOM_CONTACTS, BRIDE_CONTACTS } from "./wedding-data";

describe("contact and account data integrity", () => {
  it("preserves every stored account digit when grouping numbers", () => {
    for (const account of [...GROOM_ACCOUNTS, ...BRIDE_ACCOUNTS]) {
      expect(formatAccountNumber(account.bank, account.number).replace(/\D/g, "")).toBe(account.number);
    }
  });
  it("leaves unknown bank formats untouched", () => {
    expect(formatAccountNumber("다른 은행", "123456789")).toBe("123456789");
  });
  it("preserves all six phone numbers with eleven digits", () => {
    const contacts = [...GROOM_CONTACTS, ...BRIDE_CONTACTS];
    expect(contacts).toHaveLength(6);
    for (const contact of contacts) expect(contact.phone.replace(/\D/g, "")).toMatch(/^010\d{8}$/);
    expect(GROOM_CONTACTS.find((contact) => contact.relation === "신랑 아버지")?.phone.replace(/\D/g, "")).toBe("01072361665");
  });
});