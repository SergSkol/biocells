import './style.css';
import Playground from './modules/playground.js';
import DragItems from './modules/dragItems.js';
import Storage from './modules/storage.js';
import populate from './modules/populate.js';
import calcPlayground from './modules/logic.js';

const storage = new Storage();
const DEFAULT_PLAYGROUND_SIZE = 8;
let playgroundSize = storage.loadSize();
if (playgroundSize === null) {
  playgroundSize = DEFAULT_PLAYGROUND_SIZE;
}
let refreshIntervalId;
let stepCount = 0;
let gameStarted = storage.isGameStarted();

const syncBoardSizing = () => {
  document.documentElement.style.setProperty('--playground-size', String(playgroundSize));
  document.documentElement.style.setProperty('--size-with-trays', String(playgroundSize + 4));
};

syncBoardSizing();

const playground = new Playground(playgroundSize, playgroundSize);

const stepCountDOM = document.querySelector('#step-count');

const data = storage.load();
playground.load(data);
playground.showGrid();

const dragItems = new DragItems();

populate(playground, dragItems);

const syncTeamCells = () => {
  [1, 2].forEach((value) => {
    let trayCount = dragItems.items.filter((item) => item.x === -1
      && item.y === -1 && item.value === value).length;
    const requiredTrayCount = Math.max(0, playgroundSize - playground.getCount(value));

    while (trayCount > requiredTrayCount) {
      dragItems.hide(value, -1, -1);
      trayCount -= 1;
    }

    while (trayCount < requiredTrayCount) {
      const id = dragItems.add(-1, -1, value);
      dragItems.show(id, -1, -1);
      trayCount += 1;
    }
  });
};

syncTeamCells();

const playgroundSizeInput = document.querySelector('#playgroundSize');
const playgroundSizeNote = document.querySelector('#playground-size-note');
const playgroundSizeError = document.querySelector('#playground-size-error');
const settingsSaveBtn = document.querySelector('.popup-settings-save');
const popupSettings = document.querySelector('.popup-settings');
const contactOpenBtn = document.querySelector('.header-contact-open');
const contactBackdrop = document.querySelector('.popup-contact-backdrop');
const contactCloseBtn = document.querySelector('.popup-contact-close');

const closeContactPopup = () => {
  contactBackdrop.classList.add('hide');
  contactBackdrop.setAttribute('aria-hidden', 'true');
  contactOpenBtn.focus();
};

contactOpenBtn.addEventListener('click', () => {
  contactBackdrop.classList.remove('hide');
  contactBackdrop.setAttribute('aria-hidden', 'false');
  contactCloseBtn.focus();
});

contactCloseBtn.addEventListener('click', closeContactPopup);

contactBackdrop.addEventListener('click', (event) => {
  if (event.target === contactBackdrop) {
    closeContactPopup();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !contactBackdrop.classList.contains('hide')) {
    closeContactPopup();
  }
});

const updateSettingsForm = () => {
  playgroundSizeInput.value = String(playgroundSize);
  playgroundSizeInput.disabled = gameStarted;
  settingsSaveBtn.disabled = gameStarted;
  playgroundSizeNote.textContent = gameStarted
    ? 'The game has started. Reset to choose a new board size.'
    : 'Choose a square board from 8 to 16 before starting the game.';
  playgroundSizeError.textContent = '';
};

const markGameStarted = () => {
  if (!gameStarted) {
    gameStarted = true;
    storage.markGameStarted();
    updateSettingsForm();
  }
};

updateSettingsForm();

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData('text', ev.target.id);
}

function drop(ev) {
  ev.preventDefault();

  const id = ev.dataTransfer.getData('text');
  const item = dragItems.getItemById(id);
  const target = ev.target.closest('.drop-target');
  if (!item || !target) {
    return;
  }

  const fromX = item.x;
  const fromY = item.y;
  const { value } = item;
  const toXY = target.id.split(' '); // "cell 1 2"
  if (toXY[0] === 'cell') {
    const toX = parseInt(toXY[1], 10);
    const toY = parseInt(toXY[2], 10);

    if (playground.arr[toY][toX] > 0) {
      return;
    }

    playground.set(fromY, fromX, 0);
    playground.set(toY, toX, value);

    const newId = dragItems.add(toY, toX, value);
    dragItems.show(newId, toY, toX);
    dragItems.hide(value, fromY, fromX);

    storage.save(playground.arr);
  }
}

const startBtn = document.querySelector('.start-btn');
const stopBtn = document.querySelector('.stop-btn');
const stopGame = () => {
  clearInterval(refreshIntervalId);
  refreshIntervalId = undefined;
  startBtn.classList.remove('activated');
};

const run = () => {
  const previousBoard = playground.arr.map((row) => row.slice());
  playground.arr = calcPlayground(playground).slice();
  storage.save(playground.arr);

  populate(playground, dragItems);

  stepCount += 1;
  stepCountDOM.innerHTML = `Generation : ${stepCount}`;

  const isStable = previousBoard.every((row, rowIndex) => row.every((cell, cellIndex) => (
    cell === playground.arr[rowIndex][cellIndex]
  )));
  if (isStable && refreshIntervalId !== undefined) {
    stopGame();
  }
};

document.addEventListener('dragstart', (event) => {
  if (event.target.classList.contains('drag')) {
    drag(event);
  }
});

const dropContainer = document.querySelector('.container-grid');
dropContainer.addEventListener('drop', drop);
dropContainer.addEventListener('dragover', allowDrop);

const stepBtn = document.querySelector('.step-btn');
stepBtn.addEventListener('click', () => {
  markGameStarted();
  run();
  window.location.reload();
});

startBtn.addEventListener('click', () => {
  if (refreshIntervalId !== undefined) {
    return;
  }

  markGameStarted();
  refreshIntervalId = setInterval(run, 500);
  startBtn.classList.add('activated');
});

stopBtn.addEventListener('click', stopGame);

const resetBtn = document.querySelector('.reset-btn');
resetBtn.addEventListener('click', () => {
  storage.remove();
  window.location.reload();
});

const settingsOpenBtn = document.querySelector('.header-settings-open');
settingsOpenBtn.addEventListener('click', (event) => {
  event.preventDefault();
  updateSettingsForm();
  popupSettings.classList.toggle('hide');
});

const settingsCloseBtn = document.querySelector('.popup-settings-close');
settingsCloseBtn.addEventListener('click', (event) => {
  event.preventDefault();
  popupSettings.classList.toggle('hide');
});

playgroundSizeInput.addEventListener('input', () => {
  playgroundSizeError.textContent = '';
});

settingsSaveBtn.addEventListener('click', () => {
  if (gameStarted) {
    return;
  }

  playgroundSizeInput.setCustomValidity('');
  if (!playgroundSizeInput.reportValidity()) {
    return;
  }

  const newSize = playgroundSizeInput.valueAsNumber;
  const teamCounts = [playground.getCount(1), playground.getCount(2)];
  const hasCellsOutsideNewSize = dragItems.items.some((item) => (
    item.x >= newSize || item.y >= newSize
  ));
  if (hasCellsOutsideNewSize || teamCounts.some((count) => count > newSize)) {
    playgroundSizeError.textContent = 'Reset the board before reducing it below the current cell positions.';
    return;
  }

  if (newSize !== playgroundSize) {
    playgroundSize = newSize;
    syncBoardSizing();
    playground.resize(playgroundSize);
    playground.showGrid();
    dragItems.items
      .filter((item) => item.x >= 0 && item.y >= 0)
      .forEach((item) => dragItems.show(item.id, item.y, item.x));
    syncTeamCells();
    storage.saveSize(playgroundSize);
    storage.save(playground.arr);
  }

  playgroundSizeError.textContent = '';
  popupSettings.classList.add('hide');
});
