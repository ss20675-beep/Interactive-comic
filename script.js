const nextBtns = document.querySelectorAll('.next-section');
const sections = document.querySelectorAll('section');
const comicImage = document.getElementById('comicImage');
const stabAudio = document.getElementById('stabAudio');
const flipAudio = document.getElementById('flipAudio');
const nextPanelBtn = document.getElementById('nextPanel');
const prevPanelBtn = document.getElementById('prevPanel');
const panelContainer = document.querySelector('.comic-panel');

let currentPanel = 1;
const totalPanels = 10;

nextBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const next = sections[index + 1];
    if (next) next.scrollIntoView({ behavior: 'smooth' });
    else sections[0].scrollIntoView({ behavior: 'smooth' });
  });
});

nextPanelBtn.addEventListener('click', () => changePanel(1));
prevPanelBtn.addEventListener('click', () => changePanel(-1));

function changePanel(step) {
  let nextPanel = currentPanel + step;

  // Decision logic
  if (currentPanel === 7 && step === 1) {
    showDecision();
    return;
  }

  if (nextPanel < 1) nextPanel = 1;
  if (nextPanel > totalPanels) nextPanel = totalPanels;

  // Play sounds based on action
  if (nextPanel === 8) {
    stabAudio.currentTime = 0;
    stabAudio.play();
  } else {
    flipAudio.currentTime = 0;
    flipAudio.play();
  }

  flipPanel(nextPanel);
  currentPanel = nextPanel;

  // Handle special endings
  if (currentPanel === 10) {
    showEndButtons();
  }
}

function flipPanel(panelNumber) {
  panelContainer.classList.add('flip');
  setTimeout(() => {
    comicImage.src = `zimage/panel${panelNumber}.png`;
    panelContainer.classList.remove('flip');
  }, 500);
}

function showDecision() {
  document.querySelector('.comic-controls').innerHTML = `
    <button class="nav-btn" onclick="choosePath('confront')">Confront Saeed</button>
    <button class="nav-btn" onclick="choosePath('wait')">Wait for Security</button>
  `;
}

function choosePath(choice) {
  if (choice === 'confront') {
    flipAudio.currentTime = 0;
    flipAudio.play();
    flipPanel(8);
    currentPanel = 8;
    stabAudio.currentTime = 0;
    stabAudio.play();

    // After panel 8, enable next/prev for 81
    setTimeout(() => {
      document.querySelector('.comic-controls').innerHTML = `
        <button id="prevPanel" class="nav-btn">◀ Previous</button>
        <button id="nextPanel" class="nav-btn">Next ▶</button>
      `;
      document.getElementById('nextPanel').addEventListener('click', () => goToPanel8_1());
      document.getElementById('prevPanel').addEventListener('click', () => changePanel(-1));
    }, 1000);
  } else {
    flipAudio.currentTime = 0;
    flipAudio.play();
    flipPanel(9);
    currentPanel = 9;

    // Restore next/prev for wait path
    setTimeout(() => {
      document.querySelector('.comic-controls').innerHTML = `
        <button id="prevPanel" class="nav-btn">◀ Previous</button>
        <button id="nextPanel" class="nav-btn">Next ▶</button>
      `;
      document.getElementById('nextPanel').addEventListener('click', () => changePanel(1));
      document.getElementById('prevPanel').addEventListener('click', () => changePanel(-1));
    }, 1000);
  }
}

function goToPanel8_1() {
  flipAudio.currentTime = 0;
  flipAudio.play();
  flipPanel('81');
  currentPanel = 81;

  // Show END and GO BACK buttons at panel 81
  document.querySelector('.comic-controls').innerHTML = `
    <button class="nav-btn" onclick="goBackToDecision()">🔙 Go Back</button>
    <button class="nav-btn" onclick="showTheEnd()">🏁 End</button>
  `;
}

function goBackToDecision() {
  flipAudio.currentTime = 0;
  flipAudio.play();
  flipPanel(7);
  currentPanel = 7;
  showDecision();
}

function showTheEnd() {
  document.querySelector('.comic-controls').innerHTML = `
    <button class="nav-btn" disabled>THE END</button>
  `;
}

function showEndButtons() {
  document.querySelector('.comic-controls').innerHTML = `
    <button id="prevPanel" class="nav-btn">◀ Previous</button>
    <button class="nav-btn" disabled>THE END</button>
  `;
  document.getElementById('prevPanel').addEventListener('click', () => changePanel(-1));
}
