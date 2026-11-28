import { readZonedParts } from './wedding-datetime';

export interface CalendarMonth {
  monthName: string;
  year: number;
  highlightedDay: number;
  /** Casillas del mes en orden; `null` rellena los días previos al día 1 (semana desde domingo). */
  cells: (number | null)[];
}

export function buildCalendarMonth(iso: string): CalendarMonth {
  const { year, month, day, monthName } = readZonedParts(iso);
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  const leadingBlanks = Array.from({ length: firstWeekday }, () => null);
  const monthDays = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  return {
    monthName,
    year,
    highlightedDay: day,
    cells: [...leadingBlanks, ...monthDays],
  };
}
