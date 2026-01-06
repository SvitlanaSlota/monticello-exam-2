/* HERO SLIDER  */
const heroDots = document.querySelector('.dots'); // вертикальні крапки праворуч
const heroSlider = document.querySelector('.content > ul'); // Текстовий слайдер


heroDots.addEventListener('click', (e) => {
  if (e.target === heroDots) return; // ігноруємо клік по контейнеру

  const li = e.target;
  const i = Array.from(heroDots.children).indexOf(li);
  
  // Оновити активну крапку
  const active = heroDots.querySelector('.active');
  if (active) active.classList.remove('active');
  li.classList.add('active');

  // Прокрутити до слайду
  scrollHero(i);
});

// оновлення активної крапки при скролі слайдера
heroSlider.addEventListener('scroll', () => {
  const index = Math.round(heroSlider.scrollLeft / heroSlider.offsetWidth);
  
  const active = heroDots.querySelector('.active');
  if (active) active.classList.remove('active');
  
  // Переконатися, що індекс не виходить за межі
  if(heroDots.children[index]) {
    heroDots.children[index].classList.add('active');
  }
});

function scrollHero(index) {
  heroSlider.scrollTo({
    left: index * heroSlider.offsetWidth,
    behavior: 'smooth'
  });
}

/*NAVBAR */
const navDots = document.querySelectorAll('nav .dot');

navDots.forEach(dot => {
  dot.addEventListener('click', () => {
    navDots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
    // скрол до потрібного розділу
  });
});

/* КАРУСЕЛЬ */
const track = document.querySelector('.carousel-track');
const cards = Array.from(track.children);
const nextButton = document.querySelector('.next-button');
const prevButton = document.querySelector('.prev-button');
const dotContainer = document.querySelector('.carousel-indicators');

let currentIndex = 0;
const cardsToShow = 3;
const totalSlides = Math.ceil(cards.length / cardsToShow);

// Створення крапок пагінації
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('indicator-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.indicator-dot');

function updateCarousel() {
    const cardWidth = cards[0].getBoundingClientRect().width + 30; // ширина + gap
    track.style.transform = `translateX(-${currentIndex * cardWidth * cardsToShow}px)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

nextButton.addEventListener('click', () => {
    if (currentIndex < totalSlides - 1) {
        currentIndex++;
    } else {
        currentIndex = 0; // повернення на початок
    }
    updateCarousel();
});

prevButton.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = totalSlides - 1; // перехід в кінець
    }
    updateCarousel();
});

window.addEventListener('resize', updateCarousel);