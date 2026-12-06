import { useState } from 'react';
import {
  evaluateBooking,
  INITIAL_BOOKINGS,
  type AvailabilityDecision,
} from './booking';
import {
  DEFAULT_TIMEOUT_MS,
  explainAvailability,
  failingMockAdapter,
  mockAdapter,
} from './explain';
import { formatClockMinutes } from './validation';

export default function App() {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState<'no' | 'yes'>('no');
  const [decision, setDecision] = useState<AvailabilityDecision | null>(null);

  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isFallback, setIsFallback] = useState(false);
  const [explaining, setExplaining] = useState(false);

  const bookings = INITIAL_BOOKINGS;

  function runCheck(): AvailabilityDecision {
    const next = evaluateBooking(
      {
        start,
        durationMinutes,
        roomBlocked,
        now,
      },
      bookings
    );
    setDecision(next);
    return next;
  }

  function handleCheck() {
    setExplanation('');
    setIsFallback(false);
    runCheck();
  }

  async function handleExplain() {
    const current = decision ?? runCheck();
    setExplaining(true);
    try {
      const adapter = simulateFailure ? failingMockAdapter : mockAdapter;
      const res = await explainAvailability(
        {
          roomLabel: 'Room A-101',
          start,
          end: current.endLabel,
          isAvailable: current.isAvailable,
          reasonCode: current.reasonCode,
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
      <p className="subtitle">Room A-101 — Single-room availability checker</p>

      <div className="row">
        <label>
          Start time (HH:MM)
          <input
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>

        <label>
          Duration (minutes)
          <input
            type="number"
            step="1"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
          />
        </label>

        <label>
          Room blocked
          <select
            value={roomBlocked}
            onChange={(e) => setRoomBlocked(e.target.value as 'yes' | 'no')}
          >
            <option value="no">no</option>
            <option value="yes">yes</option>
          </select>
        </label>

        <label>
          Current time (now)
          <input
            type="time"
            value={now}
            onChange={(e) => setNow(e.target.value)}
          />
        </label>
      </div>

      <div className="row actions">
        <button type="button" onClick={handleCheck}>
          Check availability
        </button>
        <button type="button" onClick={handleExplain} disabled={explaining}>
          {explaining ? 'Explaining...' : 'Explain availability'}
        </button>
        <label className="inline">
          <input
            type="checkbox"
            checked={simulateFailure}
            onChange={(e) => setSimulateFailure(e.target.checked)}
          />
          Simulate API failure
        </label>
      </div>

      {decision && (
        <section className="decision-card" aria-live="polite">
          <p className={`result ${decision.isAvailable ? 'available' : 'unavailable'}`}>
            {decision.isAvailable ? 'Available' : 'Unavailable'} (<code>isAvailable: {String(decision.isAvailable)}</code>)
          </p>
          <p className="reason-line">
            Reason code: <code>{decision.reasonCode}</code>
          </p>
          <p className="message-line">{decision.message}</p>
        </section>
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

      <h2>Existing bookings (Room A-101)</h2>
      <ul>
        {bookings.map((b, i) => (
          <li key={b.id ?? i}>
            <strong>{b.id ?? `B${i + 1}`}</strong>: {formatClockMinutes(b.start)}–{formatClockMinutes(b.end)}
          </li>
        ))}
      </ul>
    </main>
  );
}