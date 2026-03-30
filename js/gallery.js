const track = document.getElementById('track');
const dots = document.querySelectorAll('.dot');
const locationEl = document.getElementById('location');
const yearEl = document.getElementById('year');
const totalSlides = 5;
let current = 0;

const captions = [
  { location: 'Los Angeles, CA', year: '2026' },
  { location: 'Mexico City, Mexico', year: '2026' },
  { location: 'Tokyo, Japan', year: '2025' },
  { location: 'San Francisco, CA', year: '2025' },
  { location: 'Madeira, Portugal', year: '2025' },
];

function goTo(index) {
  current = (index + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
  locationEl.textContent = captions[current].location;
  yearEl.textContent = captions[current].year;
}

document.getElementById('prev').addEventListener('click', () => goTo(current - 1));
document.getElementById('next').addEventListener('click', () => goTo(current + 1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') goTo(current - 1);
  if (e.key === 'ArrowRight') goTo(current + 1);
});
