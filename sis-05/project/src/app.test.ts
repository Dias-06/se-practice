import { test, expect } from 'vitest';
import { formatBookingRange, resolveRoom } from './App';

test('R2: unknown room id falls back safely and range uses clean separator', () => {
  const fallbackRoom = resolveRoom('non-existent-room');
  expect(fallbackRoom.id).toBe('a101');

  const formatted = formatBookingRange({ start: 600, end: 660 });
  expect(formatted).toBe('10:00-11:00');
  expect(formatted).not.toContain('вЂ“');
});