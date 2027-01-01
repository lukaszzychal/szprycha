// Pure formatting helpers. Invalid content fails the build instead of shipping.

const TIME = /^([01]?\d|2[0-3]):([0-5]\d)$/;
const PHONE = /^\+?\d[\d ]{7,}\d$/;
const EMAIL = /^[^\s@,?&]+@[^\s@,?&]+\.[^\s@,?&]+$/;

export function isEmail(value: string): boolean {
  return EMAIL.test(value);
}

export function toMinutes(time: string): number {
  const match = TIME.exec(time);
  if (!match) throw new RangeError(`Invalid time: "${time}"`);
  return Number(match[1]) * 60 + Number(match[2]);
}

export function formatPrice(pricePln: number): string {
  if (!Number.isInteger(pricePln) || pricePln <= 0) {
    throw new RangeError(`Invalid price: ${pricePln}`);
  }
  return `${pricePln} zł`;
}

export function formatTimeRange(opens: string, closes: string): string {
  if (toMinutes(opens) >= toMinutes(closes)) {
    throw new RangeError(`Invalid opening hours: ${opens} to ${closes}`);
  }
  return `${opens}\u2013${closes}`;
}

export function telHref(phone: string): string {
  if (!PHONE.test(phone)) throw new RangeError(`Invalid phone number: "${phone}"`);
  return `tel:${phone.replaceAll(' ', '')}`;
}

export function mailtoHref(email: string): string {
  if (!isEmail(email)) throw new RangeError(`Invalid e-mail address: "${email}"`);
  return `mailto:${email}`;
}
