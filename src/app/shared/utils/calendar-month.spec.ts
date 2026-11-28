import { buildCalendarMonth } from './calendar-month';

describe('buildCalendarMonth', () => {
  const august2027 = buildCalendarMonth('2027-08-18T17:30:00-05:00');

  it('reads the month, year and highlighted day from the instant', () => {
    expect(august2027.monthName).toBe('agosto');
    expect(august2027.year).toBe(2027);
    expect(august2027.highlightedDay).toBe(18);
  });

  it('pads the days before the first of the month (August 2027 starts on Sunday)', () => {
    expect(august2027.cells[0]).toBe(1);
    expect(august2027.cells.length).toBe(31);
  });

  it('adds leading blanks when the month does not start on Sunday', () => {
    const september2027 = buildCalendarMonth('2027-09-10T12:00:00-05:00');

    expect(september2027.cells.slice(0, 3)).toEqual([null, null, null]);
    expect(september2027.cells[3]).toBe(1);
    expect(september2027.cells.length).toBe(33);
  });
});
