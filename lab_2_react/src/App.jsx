import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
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
    place: 'лабораторні роботи № 2 і № 3',
    tasks: [
      'Семантична розмітка сторінки мовою HTML',
      'Поділ інтерфейсу на компоненти React',
      'Оформлення засобами CSS і Tailwind CSS',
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
  'React і Vite: основи',
  'Git: базові команди',
  'Chrome DevTools',
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header
        name="Соловйова Маргарита Максимівна"
        position="Початковий рівень у веброзробці, навчання у закладі вищої освіти"
        links={links}
      />
      <main className="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-[3fr_2fr]">
        <About />
        <Experience items={experience} />
        <Education />
        <Skills skills={skills} />
      </main>
      <Footer github="margsol09-creator" />
    </div>
  );
}

export default App;
