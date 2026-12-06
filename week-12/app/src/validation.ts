export type RawBookingInput = {
  start: string;
  durationMinutes: number | string;
  roomBlocked: 'yes' | 'no' | boolean;
  now: string;
};

export type ValidatedBookingInput = {
  startMinutes: number;
  endMinutes: number;
  durationMinutes: number;
  nowMinutes: number;
  roomBlocked: boolean;
};

export type ValidationResult =
  | { ok: true; value: ValidatedBookingInput }
  | { ok: false; message: string };

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function parseClockMinutes(value: string): number | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!TIME_PATTERN.test(trimmed)) return null;
  const [h, m] = trimmed.split(':').map(Number);
  return h * 60 + m;
}

export function formatClockMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function validateBookingInput(raw: RawBookingInput): ValidationResult {
  const startMinutes = parseClockMinutes(raw.start);
  if (startMinutes === null) {
    return {
      ok: false,
      message: 'Enter a valid start time in HH:MM format (00:00 to 23:59).',
    };
  }

  const nowMinutes = parseClockMinutes(raw.now);
  if (nowMinutes === null) {
    return {
      ok: false,
      message: 'Enter a valid current time in HH:MM format (00:00 to 23:59).',
    };
  }

  const parsedDuration =
    typeof raw.durationMinutes === 'number'
      ? raw.durationMinutes
      : Number(String(raw.durationMinutes).trim());

  if (!Number.isFinite(parsedDuration) || !Number.isInteger(parsedDuration) || parsedDuration <= 0) {
    return {
      ok: false,
      message: 'Enter a whole duration greater than 0 minutes.',
    };
  }

  const endMinutes = startMinutes + parsedDuration;
  if (endMinutes > 1440) {
    return {
      ok: false,
      message: 'The booking must finish on the same day by 24:00.',
    };
  }

  const roomBlocked =
    raw.roomBlocked === true || String(raw.roomBlocked).trim().toLowerCase() === 'yes';

  return {
    ok: true,
    value: {
      startMinutes,
      endMinutes,
      durationMinutes: parsedDuration,
      nowMinutes,
      roomBlocked,
    },
  };
}