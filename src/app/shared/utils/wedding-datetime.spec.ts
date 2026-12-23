import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import {
  formatLongDate,
  formatModelTime,
  toGoogleCalendarStamp,
} from './wedding-datetime';

describe('wedding datetime', () => {
  const ceremonyStart = '2027-08-18T17:30:00-05:00';
  const receptionStart = '2027-08-18T19:30:00-05:00';

  it('converts Bogotá local time to a Google Calendar stamp', () => {
    expect(toGoogleCalendarStamp(ceremonyStart)).toBe('20270818T223000Z');
    expect(toGoogleCalendarStamp(receptionStart)).toBe('20270819T003000Z');
  });

  it('builds the confirmation deadline label from the deadline instant', () => {
    expect(formatLongDate('2027-08-01T23:59:59-05:00')).toBe('1 de agosto de 2027');
    expect(WEDDING_INFO.confirmation.deadlineLabel).toBe('1 de agosto de 2027');
  });

  it('formats ceremony and reception times', () => {
    expect(formatModelTime(ceremonyStart)).toBe('5:30 PM');
    expect(formatModelTime(receptionStart)).toBe('7:30 PM');
  });

  it('builds calendar links from the couple and the event times', () => {
    expect(WEDDING_INFO.events.ceremony.calendarUrl).toContain('20270818T223000Z');
    expect(WEDDING_INFO.events.ceremony.calendarUrl).toContain('Boda+de+Ethan+y+Olivia');
    expect(WEDDING_INFO.events.reception.calendarUrl).toContain('20270819T003000Z/20270819T060000Z');
  });
});
