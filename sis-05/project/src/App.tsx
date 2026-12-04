import { useState } from 'react';
import { availabilityReason, canBook, type ReasonCode } from './booking';
import {
  DEFAULT_TIMEOUT_MS,
  explainAvailability,
  failingMockAdapter,
  mockAdapter,
} from './explain';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export const resolveRoom = (id: string): Room =>
  ROOMS.find((r) => r.id === id) ?? ROOMS[0];

export const formatBookingRange = (b: Interval): string =>
  `${fmt(b.start)}-${fmt(b.end)}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [reasonCode, setReasonCode] = useState<ReasonCode | null>(null);
  const [error, setError] = useState('');

  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isFallback, setIsFallback] = useState(false);
  const [explaining, setExplaining] = useState(false);

  const room = resolveRoom(roomId);

  function evaluateDecision(): { ok: boolean; reason: ReasonCode; endLabel: string } | null {
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return null;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    const endLabel = endOfDay ? '24:00' : end;

    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const request = {
      start: s,
      end: e,
      now: n,
      blocked: room.blocked || blocked,
      bookings: room.bookings,
    };

    const ok = canBook(request);
    const reason = availabilityReason(request);
    setResult(ok);
    setReasonCode(reason);
    return { ok, reason, endLabel };
  }

  function check() {
    setResult(null);
    setReasonCode(null);
    setExplanation('');
    setIsFallback(false);
    evaluateDecision();
  }

  async function handleExplain() {
    const decision =
      result !== null && reasonCode !== null
        ? { ok: result, reason: reasonCode, endLabel: endOfDay ? '24:00' : end }
        : evaluateDecision();

    if (!decision) return;

    setExplaining(true);
    try {
      const adapter = simulateFailure ? failingMockAdapter : mockAdapter;
      const res = await explainAvailability(
        {
          roomLabel: room.name,
          start,
          end: decision.endLabel,
          isAvailable: decision.ok,
          reasonCode: decision.reason,
        },
        adapter,
        DEFAULT_TIMEOUT_MS
      );
      setExplanation(res.explanation);
      setIsFallback(res.isFallback);
    } finally {
      setExplaining(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
        <label className="inline"><input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate API failure</label>
      </div>
      <div className="row">
        <button onClick={check}>Check availability</button>
        <button onClick={handleExplain} disabled={explaining}>
          {explaining ? 'Explaining...' : 'Explain availability'}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>
          {result ? 'Available' : 'Unavailable'}
        </p>
      )}
      {explanation && (
        <section className="explanation-box" aria-live="polite">
          <p className="explanation-label">
            <strong>
              {isFallback
                ? 'Generated explanation (fallback), not a booking decision:'
                : 'Generated explanation (mock), not a booking decision:'}
            </strong>
          </p>
          <p className="explanation-text">{explanation}</p>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{formatBookingRange(b)}</li>) : <li>none</li>}</ul>
    </main>
  );
}