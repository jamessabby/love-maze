document.addEventListener('DOMContentLoaded', () => {
  const fakeError = document.querySelector('.fake-error');
  const heartsContainer = document.querySelector('.hearts-container');
  const playButton = document.querySelector('.play-btn');
  const mainBody = document.querySelector('main');

  const gameAudio = new Audio('audio/game-audio.mp3');
  gameAudio.volume = 1.0;
  gameAudio.loop = true;

  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${Math.random() * 4 + 3}s`;
    heart.style.animationDelay = `${Math.random() * 2}s`;

    heartsContainer.appendChild(heart);
    heart.addEventListener('animationend', () => {
      heart.remove();
    });
  }

  fakeError.addEventListener('click', () => {
    gameAudio.play().catch(() => {
      // Browser autoplay policies may still block playback here.
    });

    mainBody.hidden = false;
    fakeError.hidden = true;
    playButton.focus();

    const heartInterval = setInterval(createHeart, 500);

    playButton.addEventListener(
      'click',
      () => {
        clearInterval(heartInterval);
        window.location.href = 'game.html';
      },
      { once: true }
    );
  }, { once: true });
});
