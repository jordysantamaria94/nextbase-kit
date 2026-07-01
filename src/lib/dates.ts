import { es } from "date-fns/locale";
import { formatInTimeZone } from "date-fns-tz";
import { addMonths, startOfMonth } from "date-fns";

const TIME_ZONE = "America/Mexico_City";

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function isTodayInMexico(date: Date | string) {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };

  const today = new Date().toLocaleDateString("en-US", options);
  const recordDate = new Date(date).toLocaleDateString("en-US", options);

  return today === recordDate;
}

export function formatLongDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;

  const formattedDate = formatInTimeZone(
    d,
    TIME_ZONE,
    "EEEE, d 'de' MMMM - h:mm aa",
    {
      locale: es,
    },
  );

  return capitalize(formattedDate);
}

export function formatShortDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  return formatInTimeZone(d, TIME_ZONE, "dd/MM/yyyy");
}

export function lastVisitsFormat(date: Date | string) {
  const isToday = isTodayInMexico(date);

  const formattedTime = isToday
    ? formatLongDate(date).split(" - ")[1]
    : formatInTimeZone(new Date(date), TIME_ZONE, "d MMM, yyyy - h:mm aa", {
      locale: es,
    });

  return formattedTime;
}

export function formatTodayTimeDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;

  const formattedDate = formatInTimeZone(d, TIME_ZONE, "h:mm aa", {
    locale: es,
  });

  return `Hoy a las ${capitalize(formattedDate)}`;
}


export function getOnlyLongDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;

  const formattedDate = formatInTimeZone(d, TIME_ZONE, "EEEE, d 'de' MMMM", {
    locale: es,
  });

  return capitalize(formattedDate);
}

export function getOnlyHour(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;

  const formattedDate = formatInTimeZone(d, TIME_ZONE, " h:mm aa", {
    locale: es,
  });

  return capitalize(formattedDate);
}

export function dateMX(): Date {
  const serverNow = new Date();
  const mexicoString = serverNow.toLocaleString("en-US", {
    timeZone: "America/Mexico_City",
  });
  return new Date(mexicoString);
}