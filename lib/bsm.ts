export interface Umpire {
  name: string; // Vorname und erster Buchstabe des Nachnamens
  level: string | null;
}

// Ein Spiel, wie /api/matches es aus der Datenbank "Ump_Map" liefert.
export interface Match {
  id: number;
  match_id: string | null;
  season: number;
  time: string;
  state: string;
  human_state: string | null;
  home_runs: number | null;
  away_runs: number | null;
  home_team_name: string | null;
  away_team_name: string | null;
  umpires: Umpire[];
  field: {
    name: string | null;
    street: string | null;
    postal_code: string | null;
    city: string | null;
    lat: number | null;
    lng: number | null;
  } | null;
  league: {
    name: string;
    acronym: string | null;
    sport: "baseball" | "softball";
    category: "top" | "nachwuchs" | "weitere";
  };
}

export function parseDate(dateStr: string): Date {
  const normalized = dateStr
    .trim()
    .replace(" ", "T")
    .replace(/\s+([+-])/, "$1")
    .replace(/([+-])(\d{2})(\d{2})$/, "$1$2:$3");
  return new Date(normalized);
}

// Shared formatter instance: constructing an Intl.DateTimeFormat is much
// more expensive than calling .format() on an existing one, and
// toLocaleDateString(...) re-resolves a fresh formatter on every call.
const dayKeyFormatter = new Intl.DateTimeFormat("de-DE", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

// Calendar-day key (Europe/Berlin) for grouping/comparing matches by day.
export function dayKey(date: Date): string {
  return dayKeyFormatter.format(date);
}

export function formatDate(dateStr: string): string {
  return parseDate(dateStr).toLocaleDateString("de-DE", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Berlin",
  });
}

export function formatTime(dateStr: string): string {
  return parseDate(dateStr).toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin",
  });
}

export function formatMonthYear(dateStr: string): string {
  return parseDate(dateStr).toLocaleDateString("de-DE", {
    month: "long",
    year: "numeric",
    timeZone: "Europe/Berlin",
  });
}
