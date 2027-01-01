const screens = [...document.querySelectorAll('.screen')];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'achievements') {
    const score = 500 + Number(localStorage.getItem('chaosBonus') || 0);
    document.getElementById('chaosScore').textContent = score.toLocaleString();
  }
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.go));
});

const scanButton = document.getElementById('scanButton');
scanButton.addEventListener('click', () => {
  if (scanButton.disabled) return;
  scanButton.disabled = true;
  const panel = document.querySelector('.scanner-face');
  const progress = document.getElementById('scanProgress');
  const status = document.getElementById('scanStatus');
  const result = document.getElementById('scanResult');
  result.classList.add('hidden');
  panel.classList.add('scanning');
  const stages = ['CONNECTING TO CHAOS DATABASE...', 'MEASURING VIBES...', 'CONSULTING THREE CONFUSED PIGEONS...', 'RESULTS ARE QUESTIONABLE...'];
  let value = 0;
  const timer = setInterval(() => {
    value += 5;
    progress.style.width = `${value}%`;
    status.textContent = stages[Math.min(3, Math.floor(value / 25))];
    if (value >= 100) {
      clearInterval(timer);
      panel.classList.remove('scanning');
      status.textContent = 'SCAN COMPLETE. SCIENCE HAS LEFT THE CHAT.';
      result.classList.remove('hidden');
      scanButton.textContent = 'SCAN COMPLETE ✓';
      localStorage.setItem('scannerComplete', 'yes');
    }
  }, 90);
});

const envelope = document.getElementById('envelope');
const letter = document.getElementById('finalLetter');
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  setTimeout(() => {
    letter.classList.remove('hidden');
    document.querySelector('.tap-hint').textContent = 'TRANSMISSION RECEIVED ♥';
  }, 450);
});

document.getElementById('restartButton').addEventListener('click', () => {
  localStorage.removeItem('chaosBonus');
  localStorage.removeItem('scannerComplete');
  location.reload();
});
