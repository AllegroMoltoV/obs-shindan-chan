import { expect, test } from 'vitest'
import { copyrightYears } from '../src/copyright'

test.each([
  ['2025-01-01T00:00:00Z', '2025', '2026'],
  ['2026-12-31T14:59:59Z', '2025-2026', '2026'],
  ['2026-12-31T15:00:00Z', '2025-2027', '2026-2027'],
  ['2027-12-31T15:00:00Z', '2025-2028', '2026-2028'],
])('copyright years in Japan at %s', (instant, screen, executable) => {
  const date = new Date(instant)
  expect(copyrightYears(2025, date)).toBe(screen)
  expect(copyrightYears(2026, date)).toBe(executable)
})
