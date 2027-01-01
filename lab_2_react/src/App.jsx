import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const links = [
  { id: 'about', title: 'Про мене' },
  { id: 'experience', title: 'Досвід' },
  { id: 'education', title: 'Освіта' },
  { id: 'skills', title: 'Навички' },
  { id: 'contacts', title: 'Контакти' },
];

const experience = [
  {
    title: 'Навчальний проєкт «Резюме»',
    year: '2026',
    place: 'лабораторні роботи № 2–4',
    tasks: [
      'Семантична розмітка сторінки мовою HTML',
      'Поділ інтерфейсу на компоненти React',
      'Оформлення засобами CSS і Tailwind CSS',
      'Динамічний вміст на JavaScript',
    ],
  },
  {
    title: 'Аналіз завантаження вебсторінок',
    year: '2026',
    place: 'лабораторна робота № 1',
    tasks: [
      'Дослідження запитів і заголовків HTTP у Chrome DevTools',
      'Перевірка сертифіката сайту та версії TLS',
    ],
  },
];

const skills = [
  'HTML',
  'CSS',
  'JavaScript: основи',
  'React і Vite: основи',
  'Git: базові команди',
  'Chrome DevTools',
];

function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    let themeByTime = getThemeByTime();
    setTheme(themeByTime);

    // О 07:00 і 21:00 тема змінюється сама; вибір кнопкою діє до цього моменту
    const timer = setInterval(() => {
      const current = getThemeByTime();
      if (current !== themeByTime) {
        themeByTime = current;
        setTheme(current);
      }
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  return (
    <div
      className={`${theme} min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200`}
    >
      <Header
        name="Соловйова Маргарита Максимівна"
        position="Початковий рівень у веброзробці, навчання у закладі вищої освіти"
        links={links}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-[3fr_2fr]">
        <About />
        <Experience items={experience} />
        <Education />
        <Skills skills={skills} />
        <Reviews />
      </main>
      <Footer github="margsol09-creator" />
      <ContactForm />
    </div>
  );
}

export default App;
