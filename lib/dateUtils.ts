export interface FormattedDates {
  gregorian: string;
  hijri: string;
  hijriSupported: boolean;
}

/**
 * Formats the current Gregorian and Hijri (Umm al-Qura) dates dynamically.
 * Includes a safe fallback if the runtime does not support islamic-umalqura.
 */
export function getTodayDates(date: Date = new Date()): FormattedDates {
  let gregorian = "";
  try {
    gregorian = new Intl.DateTimeFormat("en-PK", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    gregorian = date.toDateString();
  }

  let hijri = "";
  let hijriSupported = true;
  try {
    const formatted = new Intl.DateTimeFormat("en-TN-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);

    // Some older environments ignore the calendar extension and return Gregorian year (202x)
    if (formatted.includes(String(date.getFullYear()))) {
      hijriSupported = false;
      hijri = "Hijri calendar unavailable in this browser";
    } else {
      hijri = formatted.includes("AH") ? formatted : `${formatted} AH`;
    }
  } catch {
    hijriSupported = false;
    hijri = "Hijri calendar unavailable in this browser";
  }

  return { gregorian, hijri, hijriSupported };
}

/**
 * Returns a deterministic daily index for rotating reminders based on local calendar day.
 */
export function getDailyReminderIndex(
  totalItems: number,
  date: Date = new Date()
): number {
  if (totalItems <= 0) return 0;
  const daysSinceEpoch = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
  return Math.abs(daysSinceEpoch) % totalItems;
}
