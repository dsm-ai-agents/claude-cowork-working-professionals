function istParts(now) {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return { year: ist.getUTCFullYear(), month: ist.getUTCMonth(), day: ist.getUTCDate(), weekday: ist.getUTCDay() };
}

function atIst(year, month, day, hour, minute) {
  return new Date(Date.UTC(year, month, day, hour - 5, minute - 30));
}

function nextWorkshop(now = new Date()) {
  const { year, month, day, weekday } = istParts(now);
  const thursday = atIst(year, month, day + ((4 - weekday + 7) % 7), 6, 0);
  const saturday = atIst(year, month, day + ((6 - weekday + 7) % 7), 20, 0);
  if (now < thursday) return thursday;
  if (now < saturday) return saturday;
  const daysToNextThursday = (4 - weekday + 7) % 7 || 7;
  return atIst(year, month, day + daysToNextThursday, 6, 0);
}

function formatWorkshop(date, zone, withZone = true) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
    timeZone: zone, ...(withZone ? { timeZoneName: 'short' } : {})
  }).format(date);
}

if (typeof document !== 'undefined') {
  const workshop = nextWorkshop();
  document.querySelector('#event-ist').textContent = `📅 IST — ${formatWorkshop(workshop, 'Asia/Kolkata', false)} IST`;
  document.querySelector('#event-et').textContent = `🇺🇸 Eastern — ${formatWorkshop(workshop, 'America/New_York')}`;
  document.querySelector('#event-ct').textContent = `Central — ${formatWorkshop(workshop, 'America/Chicago')}`;
  document.querySelector('#event-pt').textContent = `Pacific — ${formatWorkshop(workshop, 'America/Los_Angeles')}`;

  const countdown = document.querySelector('#countdown');
  let seconds = 14 * 60 + 11;
  setInterval(() => {
    seconds = seconds > 0 ? seconds - 1 : 14 * 60 + 11;
    countdown.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }, 1000);
  document.querySelector('#close-offer').addEventListener('click', () => document.querySelector('.sticky-buy').remove());
}

if (typeof module !== 'undefined') module.exports = { nextWorkshop };
