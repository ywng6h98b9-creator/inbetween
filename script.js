const ticketDialog = document.querySelector('dialog');
for (const button of document.querySelectorAll('.buy')) {
  button.addEventListener('click', () => ticketDialog.showModal());
}

const posterView = document.querySelector('.poster-view');
document.querySelector('.poster-open').addEventListener('click', () => posterView.showModal());

const countdown = document.querySelector('.countdown');
const target = Date.parse(document.querySelector('.date time').dateTime);
const digits = countdown.querySelectorAll('.clock b');
let tick;

function updateCountdown() {
  clearTimeout(tick);
  const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60,
    remaining % 60
  ];
  digits.forEach((digit, index) => {
    const next = String(values[index]).padStart(2, '0');
    if (digit.textContent !== next) digit.textContent = next;
  });
  countdown.hidden = false;
  document.querySelector('#clock-title').textContent = remaining ? '距开演' : '已开演';
  if (remaining && !document.hidden) {
    tick = setTimeout(updateCountdown, 1000 - Date.now() % 1000);
  }
}
document.addEventListener('visibilitychange', updateCountdown);
updateCountdown();
