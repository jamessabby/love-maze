document.addEventListener('DOMContentLoaded', () => {
  const roseContainer = document.querySelector('.roseContainer');
  const dialogue = document.querySelector('.dialogueContainer');
  const yesButton = document.querySelector('.yesBtn');
  const maze = document.querySelector('.mazeScene');
  const sab = document.querySelector('.sab');
  const isha = document.querySelector('.isha');
  const finishScene = document.querySelector('.finishScene');
  const finishLines = document.querySelectorAll('.finish');
  const nextButton = document.querySelector('.nextButton');
  const sabStand = document.querySelector('.sabStand');
  const giveRose = document.querySelector('.giveRose');

  const gameAudio = new Audio('audio/game-audio.mp3');
  const finishAudio = new Audio('audio/finish-audio.mp3');
  gameAudio.loop = true;

  let position = mazeMap.start;
  let finishLine = 0;

  const directions = {
    ArrowUp: { column: 0, row: -1, button: document.querySelector('.upButton') },
    ArrowLeft: { column: -1, row: 0, button: document.querySelector('.leftButton') },
    ArrowRight: { column: 1, row: 0, button: document.querySelector('.rightButton') },
    ArrowDown: { column: 0, row: 1, button: document.querySelector('.downButton') },
  };

  function placeCharacter(character, { column, row }) {
    const x = mazeMap.left + column * mazeMap.step;
    const y = mazeMap.top + row * mazeMap.step;
    character.style.left = `${100 * x / mazeMap.imageSize}%`;
    character.style.top = `${100 * y / mazeMap.imageSize}%`;
  }

  placeCharacter(sab, position);
  placeCharacter(isha, mazeMap.goal);

  function createRose() {
    const rose = document.createElement('div');
    rose.className = 'rose';
    rose.style.left = `${Math.random() * 100}%`;
    rose.style.animationDuration = `${Math.random() * 4 + 3}s`;
    rose.style.animationDelay = `${Math.random() * 2}s`;
    rose.addEventListener('animationend', () => rose.remove(), { once: true });
    roseContainer.appendChild(rose);
  }

  const roseInterval = setInterval(createRose, 2000);

  yesButton.addEventListener('click', () => {
    dialogue.hidden = true;
    maze.hidden = false;
    maze.focus();
    gameAudio.play().catch(() => {});
  }, { once: true });

  function showFinish() {
    maze.hidden = true;
    finishScene.hidden = false;
    nextButton.focus();
    gameAudio.pause();
    finishAudio.play().catch(() => {});
  }

  function move(direction) {
    if (maze.hidden) return;

    const column = position.column + direction.column;
    const row = position.row + direction.row;
    if (mazeMap.rows[row]?.[column] !== '.') return;

    position = { column, row };
    placeCharacter(sab, position);

    if (column === mazeMap.goal.column && row === mazeMap.goal.row) {
      showFinish();
    }
  }

  for (const direction of Object.values(directions)) {
    direction.button.addEventListener('click', () => move(direction));
  }

  document.addEventListener('keydown', (event) => {
    if (maze.hidden || !Object.hasOwn(directions, event.key)) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    event.preventDefault();
    move(directions[event.key]);
  });

  nextButton.addEventListener('click', () => {
    if (finishScene.hidden) return;

    finishLine += 1;
    if (finishLine === finishLines.length) {
      clearInterval(roseInterval);
      window.location.href = 'index.html';
      return;
    }

    finishLines[finishLine - 1].hidden = true;
    finishLines[finishLine].hidden = false;
    if (finishLines[finishLine].classList.contains('sixthLine')) {
      sabStand.hidden = true;
      giveRose.hidden = false;
    }
  });
});
