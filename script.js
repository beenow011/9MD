// Auto-demo animated tracker for 9MDelivery
const stages = Array.from(document.querySelectorAll('.stage'));
const progressFill = document.getElementById('progressFill');
const statusLabel = document.getElementById('statusLabel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const demoBtn = document.getElementById('demoBtn');

let current = 0;
const lastIndex = stages.length - 1;
let autoplay = true;
let intervalId = null;
const demoDelay = 3000; // ms

function updateUI(index, animate=true){
  stages.forEach((s, i) => {
    s.classList.toggle('active', i <= index);
  });
  const pct = (index) / (lastIndex) * 100;
  if (animate) {
    progressFill.style.width = pct + '%';
  } else {
    progressFill.style.transition = 'none';
    progressFill.style.width = pct + '%';
    // force reflow then restore transition
    void progressFill.offsetWidth;
    progressFill.style.transition = '';
  }
  statusLabel.textContent = stages[index].querySelector('.label').textContent;
}

// step functions
function nextStep(){
  current = Math.min(lastIndex, current + 1);
  updateUI(current);
}
function prevStep(){
  current = Math.max(0, current - 1);
  updateUI(current);
}
function gotoStep(i){
  current = Math.max(0, Math.min(lastIndex, i));
  updateUI(current);
}

// autoplay demo
function startAutoplay(){
  stopAutoplay();
  intervalId = setInterval(() => {
    if (current >= lastIndex) {
      // small pause at delivered, then reset
      setTimeout(() => {
        current = 0;
        updateUI(current);
      }, demoDelay/2);
    } else {
      nextStep();
    }
  }, demoDelay);
  demoBtn.textContent = 'Pause Demo ⏸';
  autoplay = true;
}
function stopAutoplay(){
  if (intervalId) clearInterval(intervalId);
  intervalId = null;
  demoBtn.textContent = 'Demo Auto-Play ▶';
  autoplay = false;
}

// click handlers
nextBtn.addEventListener('click', () => { stopAutoplay(); nextStep(); });
prevBtn.addEventListener('click', () => { stopAutoplay(); prevStep(); });
demoBtn.addEventListener('click', () => { if (autoplay) stopAutoplay(); else startAutoplay(); });

// stage click to jump
stages.forEach((s, i) => {
  s.addEventListener('click', () => {
    stopAutoplay();
    gotoStep(i);
  });
});

// initialize
updateUI(0, false);
startAutoplay();

