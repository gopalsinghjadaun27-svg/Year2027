export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isMidnight: boolean;
}

// January 1, 2027 at exactly 12:00:00 AM IST (UTC+05:30, New Delhi)
export const TARGET_NEW_YEAR_IST_MS = Date.parse('2027-01-01T00:00:00+05:30');

export function getIstCountdown(nowMs: number = Date.now()): CountdownParts {
  const diff = TARGET_NEW_YEAR_IST_MS - nowMs;
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isMidnight: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isMidnight: false,
  };
}

export function formatIstClock(nowMs: number = Date.now()): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date(nowMs));
  } catch {
    return 'IST';
  }
}

export function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}
