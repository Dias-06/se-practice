import { test, expect } from 'vitest';
import { canBook } from './booking';

test('T01 AC4: touching after existing booking', () => {
  const result = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(true);
});

test('T02 AC1: starts at current time', () => {
  const result = canBook({ start: 540, end: 570, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T03 AC1: zero duration interval', () => {
  const result = canBook({ start: 720, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T04 AC1: reversed start and end time', () => {
  const result = canBook({ start: 750, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T05 AC1: ends after midnight boundary', () => {
  const result = canBook({ start: 1380, end: 1441, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T06 AC2: maximum booking duration of 120 minutes', () => {
  const result = canBook({ start: 720, end: 840, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(true);
});

test('T07 AC2: duration of 121 minutes exceeding maximum', () => {
  const result = canBook({ start: 720, end: 841, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T08 AC4: touching before existing booking', () => {
  const result = canBook({ start: 570, end: 600, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(true);
});

test('T09 AC4: partial overlap with existing booking', () => {
  const result = canBook({ start: 630, end: 690, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T10 AC4: candidate interval fully contains existing booking', () => {
  const result = canBook({ start: 570, end: 690, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T11 AC4: candidate interval lies entirely inside existing booking', () => {
  const result = canBook({ start: 615, end: 645, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T12 AC4: candidate interval identical to existing booking', () => {
  const result = canBook({ start: 600, end: 660, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T13 AC3: blocked room availability check', () => {
  const result = canBook({ start: 660, end: 720, now: 540, blocked: true, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('T14 AC4: availability request with empty bookings list', () => {
  const result = canBook({ start: 630, end: 690, now: 540, blocked: false, bookings: [] });
  expect(result).toBe(true);
});

test('AC5: booking data remains unchanged after call', () => {
  const bookings = [{ start: 600, end: 660 }];
  const originalCopy = structuredClone(bookings);
  const result = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings });
  expect(result).toBe(true);
  expect(bookings).toEqual(originalCopy);
});

test('X1 AC1: start at midnight with past now time', () => {
  const result = canBook({ start: 0, end: 60, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });
  expect(result).toBe(false);
});

test('X2 AC4: slot touching two existing bookings on both boundaries', () => {
  const bookings = [
    { start: 600, end: 660 },
    { start: 720, end: 780 }
  ];
  const result = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings });
  expect(result).toBe(true);
});

test('R2 AC1: non-finite inputs (NaN and Infinity) are rejected', () => {
  expect(canBook({ start: Number.NaN, end: 720, now: 540, blocked: false, bookings: [] })).toBe(false);
  expect(canBook({ start: 660, end: Number.NaN, now: 540, blocked: false, bookings: [] })).toBe(false);
  expect(canBook({ start: 660, end: 720, now: Number.NaN, blocked: false, bookings: [] })).toBe(false);
  expect(canBook({ start: 660, end: 720, now: Number.NEGATIVE_INFINITY, blocked: false, bookings: [] })).toBe(false);
});

import { evaluateBooking, INITIAL_BOOKINGS } from './booking';

test('T1: 11:30, 60 min -> Available (available)', () => {
  const res = evaluateBooking({ start: '11:30', durationMinutes: 60, roomBlocked: 'no', now: '09:00' });
  expect(res.isAvailable).toBe(true);
  expect(res.reasonCode).toBe('available');
});

test('T2: 10:30, 60 min -> Unavailable (overlap)', () => {
  const res = evaluateBooking({ start: '10:30', durationMinutes: 60, roomBlocked: 'no', now: '09:00' });
  expect(res.isAvailable).toBe(false);
  expect(res.reasonCode).toBe('overlap');
});

test('T3: 11:30, 60 min, blocked = yes -> Unavailable (room_blocked)', () => {
  const res = evaluateBooking({ start: '11:30', durationMinutes: 60, roomBlocked: 'yes', now: '09:00' });
  expect(res.isAvailable).toBe(false);
  expect(res.reasonCode).toBe('room_blocked');
});

test('T4: 11:30, 0 min -> validation error (invalid_time)', () => {
  const res = evaluateBooking({ start: '11:30', durationMinutes: 0, roomBlocked: 'no', now: '09:00' });
  expect(res.isAvailable).toBe(false);
  expect(res.reasonCode).toBe('invalid_time');
});

test('T5: 11:30, 121 min -> validation error (too_long)', () => {
  const res = evaluateBooking({ start: '11:30', durationMinutes: 121, roomBlocked: 'no', now: '09:00' });
  expect(res.isAvailable).toBe(false);
  expect(res.reasonCode).toBe('too_long');
});

test('T6: 08:00, 30 min -> validation error (past_time)', () => {
  const res = evaluateBooking({ start: '08:00', durationMinutes: 30, roomBlocked: 'no', now: '09:00' });
  expect(res.isAvailable).toBe(false);
  expect(res.reasonCode).toBe('past_time');
});

test('T7: 13:00, 60 min (ends when B2 starts) -> Available (available)', () => {
  const res = evaluateBooking({ start: '13:00', durationMinutes: 60, roomBlocked: 'no', now: '09:00' });
  expect(res.isAvailable).toBe(true);
  expect(res.reasonCode).toBe('available');
});

test('T8: after running T1-T7, bookings remain exactly B1 and B2 unchanged', () => {
  const inputs = [
    { start: '11:30', durationMinutes: 60, roomBlocked: 'no' as const, now: '09:00' },
    { start: '10:30', durationMinutes: 60, roomBlocked: 'no' as const, now: '09:00' },
    { start: '11:30', durationMinutes: 60, roomBlocked: 'yes' as const, now: '09:00' },
    { start: '11:30', durationMinutes: 0, roomBlocked: 'no' as const, now: '09:00' },
    { start: '11:30', durationMinutes: 121, roomBlocked: 'no' as const, now: '09:00' },
    { start: '08:00', durationMinutes: 30, roomBlocked: 'no' as const, now: '09:00' },
    { start: '13:00', durationMinutes: 60, roomBlocked: 'no' as const, now: '09:00' },
  ];
  for (const item of inputs) {
    evaluateBooking(item, INITIAL_BOOKINGS);
  }
  expect(INITIAL_BOOKINGS).toEqual([
    { id: 'B1', start: 600, end: 660 },
    { id: 'B2', start: 840, end: 900 },
  ]);
});