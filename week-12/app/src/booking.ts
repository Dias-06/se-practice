import {
  formatClockMinutes,
  validateBookingInput,
  type RawBookingInput,
} from './validation';

const MAX_DURATION_MINUTES = 120;
const MINUTES_PER_DAY = 1440;

export type Interval = { id?: string; start: number; end: number };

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
  bookings: ReadonlyArray<Interval>;
};

export type AvailabilityDecision = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
  endLabel: string;
};

export const INITIAL_BOOKINGS: ReadonlyArray<Interval> = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }), // 10:00–11:00
  Object.freeze({ id: 'B2', start: 840, end: 900 }), // 14:00–15:00
]);

function hasFiniteTimes(start: number, end: number, now: number): boolean {
  return Number.isFinite(start) && Number.isFinite(end) && Number.isFinite(now);
}

function isValidDayInterval(start: number, end: number, now: number): boolean {
  return (
    hasFiniteTimes(start, end, now) &&
    Number.isInteger(start) &&
    Number.isInteger(end) &&
    start >= 0 &&
    end > start &&
    end <= MINUTES_PER_DAY
  );
}

function withinMaxDuration(start: number, end: number): boolean {
  return end - start <= MAX_DURATION_MINUTES;
}

function findOverlap(start: number, end: number, bookings: ReadonlyArray<Interval>): Interval | undefined {
  return bookings.find((b) => start < b.end && b.start < end);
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
  if (findOverlap(start, end, bookings)) {
    return 'overlap';
  }
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

export function evaluateBooking(
  raw: RawBookingInput,
  bookings: ReadonlyArray<Interval> = INITIAL_BOOKINGS
): AvailabilityDecision {
  const validated = validateBookingInput(raw);
  if (!validated.ok) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_time',
      message: validated.message,
      endLabel: '24:00',
    };
  }

  const { startMinutes, endMinutes, nowMinutes, roomBlocked } = validated.value;
  const endLabel = formatClockMinutes(endMinutes);

  const reasonCode = availabilityReason({
    start: startMinutes,
    end: endMinutes,
    now: nowMinutes,
    blocked: roomBlocked,
    bookings,
  });

  switch (reasonCode) {
    case 'invalid_time':
      return {
        isAvailable: false,
        reasonCode,
        message: 'Enter a valid time window within the same day.',
        endLabel,
      };
    case 'past_time':
      return {
        isAvailable: false,
        reasonCode,
        message: 'Choose a start time later than now.',
        endLabel,
      };
    case 'too_long':
      return {
        isAvailable: false,
        reasonCode,
        message: 'A booking can last at most 120 minutes.',
        endLabel,
      };
    case 'room_blocked':
      return {
        isAvailable: false,
        reasonCode,
        message: 'Room A-101 is blocked.',
        endLabel,
      };
    case 'overlap': {
      const conflict = findOverlap(startMinutes, endMinutes, bookings);
      const conflictText = conflict
        ? ` (${conflict.id ? `${conflict.id} ` : ''}${formatClockMinutes(conflict.start)}–${formatClockMinutes(conflict.end)})`
        : '';
      return {
        isAvailable: false,
        reasonCode,
        message: `Overlaps with existing booking${conflictText}.`,
        endLabel,
      };
    }
    case 'available':
      return {
        isAvailable: true,
        reasonCode,
        message: `Room A-101 is available from ${raw.start} to${endLabel}.`,
        endLabel,
      };
  }
}