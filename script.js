'use strict';

/* ========== 1. Дані про систему та браузер у localStorage ========== */

function collectSystemInfo() {
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    vendor: navigator.vendor,
    language: navigator.language,
    languages: navigator.languages.join(', '),
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine,
    processorCores: navigator.hardwareConcurrency,
    screenSize: `${screen.width}×${screen.height}`,
    colorDepth: screen.colorDepth,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}

function saveSystemInfo() {
  for (const [key, value] of Object.entries(collectSystemInfo())) {
    localStorage.setItem(key, String(value));
  }
}

function showLocalStorage() {
  const list = document.getElementById('system-info');
  list.replaceChildren();

  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = key;
    description.textContent = localStorage.getItem(key);
    list.append(term, description);
  }
}

/* ========== 2. Коментарі із сервера ========== */

const VARIANT = 15;
const COMMENTS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

function createReview(comment) {
  const item = document.createElement('li');
  const title = document.createElement('h3');
  const author = document.createElement('p');
  const text = document.createElement('p');

  // textContent не виконує HTML, тому дані із сервера безпечні для сторінки
  title.textContent = comment.name;
  author.textContent = comment.email;
  author.className = 'meta';
  text.textContent = comment.body;

  item.append(title, author, text);
  return item;
}

async function loadReviews() {
  const status = document.getElementById('reviews-status');

  try {
    const response = await fetch(COMMENTS_URL);
    if (!response.ok) {
      throw new Error(`Код відповіді ${response.status}`);
    }
    const comments = await response.json();
    document.getElementById('reviews-list').append(...comments.map(createReview));
    status.hidden = true;
  } catch (error) {
    console.error('Помилка завантаження коментарів:', error);
    status.textContent = 'Не вдалося завантажити відгуки. Оновіть сторінку.';
  }
}

/* ========== 3. Модальне вікно з формою ========== */

const FEEDBACK_DELAY = 60000; // 1 хвилина
const FEEDBACK_CLOSED_KEY = 'feedbackClosed';

function setupFeedback() {
  const dialog = document.getElementById('feedback');

  document.getElementById('feedback-close').addEventListener('click', () => {
    dialog.close();
  });

  // Подія close настає і після кнопки, і після клавіші Esc
  dialog.addEventListener('close', () => {
    sessionStorage.setItem(FEEDBACK_CLOSED_KEY, 'true');
  });

  if (sessionStorage.getItem(FEEDBACK_CLOSED_KEY) !== 'true') {
    setTimeout(() => dialog.showModal(), FEEDBACK_DELAY);
  }
}

/* ========== 4. Денна та нічна теми ========== */

const DAY_START = 7;
const DAY_END = 21;

function getThemeByTime(date = new Date()) {
  const hours = date.getHours();
  return hours >= DAY_START && hours < DAY_END ? 'light' : 'dark';
}

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  document.getElementById('theme-toggle').textContent =
    theme === 'dark' ? 'Увімкнути денну тему' : 'Увімкнути нічну тему';
}

function setupTheme() {
  let themeByTime = getThemeByTime();
  applyTheme(themeByTime);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
  });

  // О 07:00 і 21:00 тема змінюється сама; вибір кнопкою діє до цього моменту
  setInterval(() => {
    const current = getThemeByTime();
    if (current !== themeByTime) {
      themeByTime = current;
      applyTheme(current);
    }
  }, 60000);
}

setupTheme();
saveSystemInfo();
showLocalStorage();
setupFeedback();
loadReviews();
