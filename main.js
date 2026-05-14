const randomNumberContainer = document.getElementById('random-number-display-container');
const generateNumberBtn = document.getElementById('generate-number-btn');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// --- Theme Logic ---
const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);
updateToggleIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  body.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateToggleIcon(newTheme);
});

function updateToggleIcon(theme) {
  themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
}

// --- Number Generation Logic ---
generateNumberBtn.addEventListener('click', () => {
  const numbers = new Set();
  while (numbers.size < 6) {
    const randomNumber = Math.floor(Math.random() * 49) + 1;
    numbers.add(randomNumber);
  }

  randomNumberContainer.innerHTML = '';
  const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

  for (const number of sortedNumbers) {
    const numberCircle = document.createElement('div');
    numberCircle.classList.add('number-circle');
    numberCircle.textContent = number;
    randomNumberContainer.appendChild(numberCircle);
  }
});
