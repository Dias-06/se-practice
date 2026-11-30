const MAX_DURATION_MINUTES = 120;
const MINUTES_PER_DAY = 1440;

export type Interval = { start: number; end: number };

export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Array<{ start: number; end: number }>;
};

function hasFiniteTimes(start: number, end: number, now: number): boolean {
  return Number.isFinite(start) && Number.isFinite(end) && Number.isFinite(now);
}

function isValidDayInterval(start: number, end: number, now: number): boolean {
  return (
    hasFiniteTimes(start, end, now) &&
    start >= 0 &&
    end > start &&
    end <= MINUTES_PER_DAY
  );
}

function withinMaxDuration(start: number, end: number): boolean {
  return end - start <= MAX_DURATION_MINUTES;
}

function overlapsAny(start: number, end: number, bookings: Interval[]): boolean {
  return bookings.some((b) => start < b.end && b.start < end);
}

export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: BookingRequest): ReasonCode {
  if (!isValidDayInterval(start, end, now)) {
    return 'invalid_time';
  }
  if (start <= now) {
    return 'past_time';
  }
  if (!withinMaxDuration(start, end)) {
    return 'too_long';
  }
  if (blocked) {
    return 'room_blocked';
  }
  if (overlapsAny(start, end, bookings)) {
    return 'overlap';
  }
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}