// Smooth fade-in music
    const music = document.getElementById('bg-music');
    music.volume = 0;
    const fadeIn = setInterval(() => {
      if (music.volume < 0.5) music.volume += 0.01;
      else clearInterval(fadeIn);
    }, 200);

    // Floating hearts animation
    const heartsContainer = document.getElementById('hearts');
    function createHeart() {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerHTML = '❤';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = (7 + Math.random() * 5) + 's';
      heart.style.fontSize = (15 + Math.random() * 15) + 'px';
      heartsContainer.appendChild(heart);
      setTimeout(() => heart.remove(), 10000);
    }
    setInterval(createHeart, 900);

    // Show all immediately on load
    window.addEventListener('load', () => {
      document.querySelectorAll('.love-img, .quote, .closing').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });

    

    // Navbar scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  const dateBox = document.querySelector('.digital-date');
  if (window.scrollY > 30) {
    header.classList.add('scrolled');
    dateBox.classList.add('scrolled'); // ✨ change color on scroll
  } else {
    header.classList.remove('scrolled');
    dateBox.classList.remove('scrolled');
  }
});

 // 🎂 Set your special date here
  const birthdayDay = "Day";
  const birthdayMonth = "Month";

  document.getElementById("birthday-date").textContent =
    `${birthdayDay < 10 ? "0" + birthdayDay : birthdayDay} : ${birthdayMonth}`;



document.addEventListener('DOMContentLoaded', function () {
  const productCarousel = document.querySelector('#productCarousel');

  // Initialize Bootstrap Carousel with auto-slide & infinite loop
  const carousel = new bootstrap.Carousel(productCarousel, {
    interval: 4000, // slide every 3 seconds
    ride: 'carousel', // auto start
    wrap: true,       // enable infinite looping
    pause: false      // don’t stop when hovered
  });

  // Manual controls (optional, but smooth)
  document.querySelector('.carousel-control-prev').addEventListener('click', () => {
    carousel.prev();
  });

  document.querySelector('.carousel-control-next').addEventListener('click', () => {
    carousel.next();
  });
});

    