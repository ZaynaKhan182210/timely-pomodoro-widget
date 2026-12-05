const timerDisplay = document.getElementById('timer');
const timerCaption = document.getElementById('timerCaption');
const startButton = document.getElementById('startButton');
const resetButton = document.getElementById('resetButton');
const sessionCountDisplay = document.getElementById('sessionCount');
const ring = document.querySelector('.ring-progress');
const modeButtons = [...document.querySelectorAll('.mode')];
const ringLength = 2 * Math.PI * 96;

const sessionLengths = {
  focus: Number(localStorage.getItem('timelyFocusMinutes') || 25),
  break: Number(localStorage.getItem('timelyBreakMinutes') || 5)
};
let focusSessions = Number(localStorage.getItem('timelySessions') || 0);
let activeLength = sessionLengths.focus * 60;
let secondsRemaining = activeLength;
let timerInterval;

function getActiveMode() {
  return modeButtons.find((button) => button.classList.contains('active'));
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(secondsRemaining / 60)).padStart(2, '0');
  const seconds = String(secondsRemaining % 60).padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${seconds}`;
  ring.style.strokeDasharray = ringLength;
  ring.style.strokeDashoffset = ringLength * (1 - secondsRemaining / activeLength);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = undefined;
  startButton.innerHTML = `<span>▶</span> Start ${getActiveMode().dataset.kind}`;
  timerCaption.textContent = 'READY WHEN YOU ARE';
}

function selectMode(button) {
  stopTimer();
  modeButtons.forEach((mode) => mode.classList.toggle('active', mode === button));
  activeLength = Number(button.dataset.minutes) * 60;
  secondsRemaining = activeLength;
  startButton.innerHTML = `<span>▶</span> Start ${button.dataset.kind}`;
  timerCaption.textContent = button.dataset.kind === 'break' ? 'TAKE A BREATHER' : 'READY WHEN YOU ARE';
  updateTimerDisplay();
}

function finishTimer(mode) {
  clearInterval(timerInterval);
  timerInterval = undefined;
  if (mode.dataset.kind === 'focus') {
    focusSessions += 1;
    localStorage.setItem('timelySessions', String(focusSessions));
    sessionCountDisplay.textContent = focusSessions;
  }
  startButton.innerHTML = `<span>▶</span> Start ${mode.dataset.kind}`;
  timerCaption.textContent = 'NICE WORK!';
}

startButton.addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = undefined;
    startButton.innerHTML = '<span>▶</span> Resume';
    timerCaption.textContent = 'PAUSED';
    return;
  }

  const mode = getActiveMode();
  startButton.innerHTML = '<span>Ⅱ</span> Pause';
  timerCaption.textContent = "YOU'RE IN THE ZONE";
  timerInterval = setInterval(() => {
    secondsRemaining -= 1;
    updateTimerDisplay();
    if (secondsRemaining <= 0) finishTimer(mode);
  }, 1000);
});

resetButton.addEventListener('click', () => {
  stopTimer();
  secondsRemaining = activeLength;
  updateTimerDisplay();
});
modeButtons.forEach((button) => {
  const minutes = sessionLengths[button.dataset.kind];
  button.dataset.minutes = minutes;
  button.querySelector('.mode-time').textContent = `${minutes}m`;
  button.addEventListener('click', () => selectMode(button));
});

const durationDialog = document.getElementById('durationDialog');
const durationForm = document.getElementById('durationForm');
const focusMinutesInput = document.getElementById('focusMinutes');
const breakMinutesInput = document.getElementById('breakMinutes');

document.getElementById('settingsButton').addEventListener('click', () => {
  focusMinutesInput.value = sessionLengths.focus;
  breakMinutesInput.value = sessionLengths.break;
  durationDialog.showModal();
});
document.getElementById('closeSettings').addEventListener('click', () => durationDialog.close());
document.getElementById('cancelSettings').addEventListener('click', () => durationDialog.close());

durationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  sessionLengths.focus = Number(focusMinutesInput.value);
  sessionLengths.break = Number(breakMinutesInput.value);
  localStorage.setItem('timelyFocusMinutes', String(sessionLengths.focus));
  localStorage.setItem('timelyBreakMinutes', String(sessionLengths.break));

  modeButtons.forEach((button) => {
    const minutes = sessionLengths[button.dataset.kind];
    button.dataset.minutes = minutes;
    button.querySelector('.mode-time').textContent = `${minutes}m`;
  });
  stopTimer();
  activeLength = sessionLengths[getActiveMode().dataset.kind] * 60;
  secondsRemaining = activeLength;
  updateTimerDisplay();
  durationDialog.close();
});

sessionCountDisplay.textContent = focusSessions;
updateTimerDisplay();
