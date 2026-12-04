import { test, expect, vi } from 'vitest';
import { availabilityReason, canBook } from './booking';
import {
  explainAvailability,
  mockAdapter,
  type ExplainAdapter,
} from './explain';

const EXISTING_BOOKING = [{ start: 600, end: 660 }]; // 10:00-11:00

test('E1 F1 F2: available slot returns available code and matching explanation', async () => {
  const req = {
    start: 660,
    end: 720,
    now: 540,
    blocked: false,
    bookings: EXISTING_BOOKING,
  };
  const isAvailable = canBook(req);
  const reasonCode = availabilityReason(req);

  expect(isAvailable).toBe(true);
  expect(reasonCode).toBe('available');

  const res = await explainAvailability({
    roomLabel: 'Room A-101',
    start: '11:00',
    end: '12:00',
    isAvailable,
    reasonCode,
  });

  expect(res.isFallback).toBe(false);
  expect(res.isAvailable).toBe(true);
  expect(res.explanation.toLowerCase()).toContain('available');
  expect(res.explanation.toLowerCase()).not.toContain('unavailable');
});

test('E2 F1 F2: overlapping slot returns overlap code and mentions overlap', async () => {
  const req = {
    start: 630,
    end: 690,
    now: 540,
    blocked: false,
    bookings: EXISTING_BOOKING,
  };
  const isAvailable = canBook(req);
  const reasonCode = availabilityReason(req);

  expect(isAvailable).toBe(false);
  expect(reasonCode).toBe('overlap');

  const res = await explainAvailability({
    roomLabel: 'Room A-101',
    start: '10:30',
    end: '11:30',
    isAvailable,
    reasonCode,
  });

  expect(res.isFallback).toBe(false);
  expect(res.isAvailable).toBe(false);
  expect(res.explanation.toLowerCase()).toContain('unavailable');
  expect(res.explanation.toLowerCase()).toContain('overlap');
});

test('E3 F1 F2: blocked room returns room_blocked code and explanation', async () => {
  const req = {
    start: 660,
    end: 720,
    now: 540,
    blocked: true,
    bookings: EXISTING_BOOKING,
  };
  const isAvailable = canBook(req);
  const reasonCode = availabilityReason(req);

  expect(isAvailable).toBe(false);
  expect(reasonCode).toBe('room_blocked');

  const res = await explainAvailability({
    roomLabel: 'Room A-101',
    start: '11:00',
    end: '12:00',
    isAvailable,
    reasonCode,
  });

  expect(res.isFallback).toBe(false);
  expect(res.explanation.toLowerCase()).toContain('blocked');
});

test('E4 F1 F2: invalid reversed time returns invalid_time code', async () => {
  const req = {
    start: 750,
    end: 720,
    now: 540,
    blocked: false,
    bookings: EXISTING_BOOKING,
  };
  const isAvailable = canBook(req);
  const reasonCode = availabilityReason(req);

  expect(isAvailable).toBe(false);
  expect(reasonCode).toBe('invalid_time');

  const res = await explainAvailability({
    roomLabel: 'Room A-101',
    start: '12:30',
    end: '12:00',
    isAvailable,
    reasonCode,
  });

  expect(res.explanation.toLowerCase()).toContain('invalid');
});

test('E5 F1 F2: past start time returns past_time code', async () => {
  const req = {
    start: 480,
    end: 510,
    now: 540,
    blocked: false,
    bookings: EXISTING_BOOKING,
  };
  const isAvailable = canBook(req);
  const reasonCode = availabilityReason(req);

  expect(isAvailable).toBe(false);
  expect(reasonCode).toBe('past_time');

  const res = await explainAvailability({
    roomLabel: 'Room A-101',
    start: '08:00',
    end: '08:30',
    isAvailable,
    reasonCode,
  });

  expect(res.explanation.toLowerCase()).toContain('unavailable');
});

test('E6 F3: blank room label is rejected before calling adapter', async () => {
  const spyAdapter = vi.fn(mockAdapter);

  const res = await explainAvailability(
    {
      roomLabel: '   ',
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    },
    spyAdapter
  );

  expect(spyAdapter).not.toHaveBeenCalled();
  expect(res.isFallback).toBe(true);
  expect(res.isAvailable).toBe(true);
});

test('E7 F3: overly long 500-character room label is rejected before calling adapter', async () => {
  const spyAdapter = vi.fn(mockAdapter);

  const res = await explainAvailability(
    {
      roomLabel: 'R'.repeat(500),
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    },
    spyAdapter
  );

  expect(spyAdapter).not.toHaveBeenCalled();
  expect(res.isFallback).toBe(true);
  expect(res.isAvailable).toBe(true);
});

test('E8 F4: an adapter that never answers times out into the fallback', async () => {
  const neverResolvingAdapter: ExplainAdapter = () => new Promise(() => {});

  const res = await explainAvailability(
    {
      roomLabel: 'Room A-101',
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    },
    neverResolvingAdapter,
    50
  );

  expect(res.isFallback).toBe(true);
  expect(res.isAvailable).toBe(true);
  expect(res.explanation).toContain('Room A-101 is available from 11:00 to 12:00');
});

test('E9 F4: an adapter that throws produces a safe fallback without changing decision', async () => {
  const throwingAdapter: ExplainAdapter = async () => {
    throw new Error('Network error');
  };

  const res = await explainAvailability(
    {
      roomLabel: 'Room A-101',
      start: '10:30',
      end: '11:30',
      isAvailable: false,
      reasonCode: 'overlap',
    },
    throwingAdapter
  );

  expect(res.isFallback).toBe(true);
  expect(res.isAvailable).toBe(false);
  expect(res.explanation).toContain('overlaps with an existing booking');
});

test('V1 F2: output claiming an available room is occupied falls back safely', async () => {
  const contradictingAdapter: ExplainAdapter = async () => ({
    explanation: 'Room A-101 is occupied from 11:00 to 12:00.',
  });

  const res = await explainAvailability(
    {
      roomLabel: 'Room A-101',
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    },
    contradictingAdapter
  );

  expect(res.isFallback).toBe(true);
  expect(res.isAvailable).toBe(true);
  expect(res.explanation).toContain('Room A-101 is available from 11:00 to 12:00');
});

test('V2 F4: non-positive timeoutMs immediately returns deterministic fallback', async () => {
  const resZero = await explainAvailability(
    {
      roomLabel: 'Room A-101',
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    },
    mockAdapter,
    0
  );

  expect(resZero.isFallback).toBe(true);
  expect(resZero.isAvailable).toBe(true);
});

test('R1: valid negative synonyms like reserved or taken pass output validation', async () => {
  const synonymAdapter: ExplainAdapter = async () => ({
    explanation: 'Room A-101 is reserved from 10:30 to 11:30.',
  });

  const res = await explainAvailability(
    {
      roomLabel: 'Room A-101',
      start: '10:30',
      end: '11:30',
      isAvailable: false,
      reasonCode: 'overlap',
    },
    synonymAdapter
  );

  expect(res.isFallback).toBe(false);
  expect(res.isAvailable).toBe(false);
  expect(res.explanation).toContain('reserved');
});