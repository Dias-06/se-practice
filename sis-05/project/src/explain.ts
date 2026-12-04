import type { ReasonCode } from './booking';

export type ExplainInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
};

export type ExplainOutput = {
  explanation: string;
};

export type ExplainAdapter = (
  input: ExplainInput,
  signal?: AbortSignal
) => Promise<ExplainOutput>;

export type ExplainResult = {
  explanation: string;
  isFallback: boolean;
  isAvailable: boolean;
};

export const DEFAULT_TIMEOUT_MS = 2000;

export const SYSTEM_INSTRUCTION =
  'Explain the room availability decision in at most two short sentences using only the provided JSON fields (`roomLabel`, `start`, `end`, `isAvailable`, `reasonCode`). Do not invent times, existing bookings, or people, and never contradict `isAvailable`.';
const VALID_REASON_CODES: ReadonlySet<ReasonCode> = new Set([
  'available',
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
]);

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$|^24:00$/;

export function buildFallbackExplanation(input: Partial<ExplainInput>): string {
  const room =
    typeof input.roomLabel === 'string' && input.roomLabel.trim().length > 0
      ? input.roomLabel.trim().slice(0, 60)
      : 'The selected room';
  const windowText =
    typeof input.start === 'string' &&
    typeof input.end === 'string' &&
    TIME_PATTERN.test(input.start) &&
    TIME_PATTERN.test(input.end)
      ? ` from ${input.start} to ${input.end}`
      : '';

  switch (input.reasonCode) {
    case 'available':
      return `${room} is available${windowText}. No conflicts or restrictions apply.`;
    case 'overlap':
      return `${room} is unavailable${windowText} because it overlaps with an existing booking.`;
    case 'room_blocked':
      return `${room} is unavailable${windowText} because the room is currently blocked.`;
    case 'too_long':
      return `${room} is unavailable${windowText} because the requested duration exceeds 120 minutes.`;
    case 'past_time':
      return `${room} is unavailable${windowText} because the start time must be after the current time.`;
    case 'invalid_time':
    default:
      return `${room} is unavailable${windowText} because the requested time interval is invalid.`;
  }
}

export function validateExplainInput(input: ExplainInput): boolean {
  if (!input || typeof input !== 'object') return false;
  if (typeof input.roomLabel !== 'string') return false;
  const trimmedLabel = input.roomLabel.trim();
  if (trimmedLabel.length < 1 || trimmedLabel.length > 60) return false;
  if (typeof input.start !== 'string' || !TIME_PATTERN.test(input.start)) return false;
  if (typeof input.end !== 'string' || !TIME_PATTERN.test(input.end)) return false;
  if (typeof input.isAvailable !== 'boolean') return false;
  if (!VALID_REASON_CODES.has(input.reasonCode)) return false;
  if (input.isAvailable !== (input.reasonCode === 'available')) return false;
  return true;
}

function countSentences(text: string): number {
  const parts = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length;
}

export function validateExplainOutput(
  output: unknown,
  input: ExplainInput
): boolean {
  if (!output || typeof output !== 'object') return false;
  const text = (output as { explanation?: unknown }).explanation;
  if (typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 280) return false;
  if (countSentences(trimmed) > 2) return false;

  const lower = trimmed.toLowerCase();
  const mentionsUnavailable =
    lower.includes('unavailable') ||
    lower.includes('not available') ||
    lower.includes('cannot') ||
    lower.includes('occupied') ||
    lower.includes('booked') ||
    lower.includes('closed') ||
    lower.includes('reserved') ||
    lower.includes('taken') ||
    lower.includes('in use');

  if (input.isAvailable) {
    if (mentionsUnavailable) return false;
    if (!lower.includes('available') && !lower.includes('free')) return false;
  } else {
    if (!mentionsUnavailable) return false;
  }

  const mentionedTimes = trimmed.match(/\b\d{1,2}:\d{2}\b/g) ?? [];
  const allowedTimes = new Set([input.start, input.end]);
  for (const t of mentionedTimes) {
    if (!allowedTimes.has(t)) return false;
  }

  return true;
}

export const mockAdapter: ExplainAdapter = async (input) => {
  const room = input.roomLabel.trim();
  switch (input.reasonCode) {
    case 'available':
      return {
        explanation: `${room} is available from ${input.start} to ${input.end}. The slot meets all booking rules and has no conflicts.`,
      };
    case 'overlap':
      return {
        explanation: `${room} is unavailable from ${input.start} to ${input.end} due to an overlap with an existing booking.`,
      };
    case 'room_blocked':
      return {
        explanation: `${room} is unavailable from ${input.start} to ${input.end} because the room is blocked.`,
      };
    case 'too_long':
      return {
        explanation: `${room} is unavailable from ${input.start} to ${input.end} because bookings cannot exceed 120 minutes.`,
      };
    case 'past_time':
      return {
        explanation: `${room} is unavailable from ${input.start} to ${input.end} because the start time is not in the future.`,
      };
    case 'invalid_time':
    default:
      return {
        explanation: `${room} is unavailable because the time window ${input.start} to ${input.end} is invalid.`,
      };
  }
};

export const failingMockAdapter: ExplainAdapter = async () => {
  throw new Error('Simulated model API failure');
};

export async function explainAvailability(
  input: ExplainInput,
  adapter: ExplainAdapter = mockAdapter,
  timeoutMs: number = DEFAULT_TIMEOUT_MS
): Promise<ExplainResult> {
  const safeAvailable = Boolean(input?.isAvailable);

  if (!validateExplainInput(input)) {
    return {
      explanation: buildFallbackExplanation(input),
      isFallback: true,
      isAvailable: safeAvailable,
    };
  }

  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    return {
      explanation: buildFallbackExplanation(input),
      isFallback: true,
      isAvailable: input.isAvailable,
    };
  }

  const controller = new AbortController();
  let timerId: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timerId = setTimeout(() => {
      controller.abort();
      reject(new Error(`Explanation timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    const rawOutput = await Promise.race([
      adapter(input, controller.signal),
      timeoutPromise,
    ]);

    if (!validateExplainOutput(rawOutput, input)) {
      return {
        explanation: buildFallbackExplanation(input),
        isFallback: true,
        isAvailable: input.isAvailable,
      };
    }

    return {
      explanation: rawOutput.explanation.trim(),
      isFallback: false,
      isAvailable: input.isAvailable,
    };
  } catch {
    return {
      explanation: buildFallbackExplanation(input),
      isFallback: true,
      isAvailable: input.isAvailable,
    };
  } finally {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
  }
}