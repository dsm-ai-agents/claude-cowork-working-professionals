const countdown = document.querySelector('#countdown');
let seconds = 14 * 60 + 11;
setInterval(() => {
  seconds = seconds > 0 ? seconds - 1 : 14 * 60 + 11;
  countdown.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}, 1000);
document.querySelector('#close-offer').addEventListener('click', () => document.querySelector('.sticky-buy').remove());
