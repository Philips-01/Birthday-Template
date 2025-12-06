let timeLeft = 5;
    const countdown = document.getElementById('countdown');
    const button = document.getElementById('openBtn');

    const timer = setInterval(() => {
      timeLeft--;
      countdown.textContent = `00:0${timeLeft}`;
      if (timeLeft <= 0) {
        clearInterval(timer);
        countdown.textContent = "00:00";

        // Fade out timer and fade in button
        countdown.classList.add('hide');
        setTimeout(() => {
          countdown.style.display = "none";
          button.classList.add('show');
        }, 1000);
      }
    }, 1000);