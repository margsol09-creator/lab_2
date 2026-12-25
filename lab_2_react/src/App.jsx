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
    place: 'лабораторна робота № 2',
    tasks: [
      'Семантична розмітка сторінки мовою HTML',
      'Поділ інтерфейсу на компоненти React',
      'Ведення історії змін у Git',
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
  'HTML: семантична розмітка',
  'React і Vite: основи',
  'Git: базові команди',
  'Chrome DevTools',
];

function App() {
  return (
    <div>
      <Header
        name="Соловйова Маргарита Максимівна"
        position="Початковий рівень у веброзробці, навчання у закладі вищої освіти"
        links={links}
      />
      <main>
        <About />
        <Experience items={experience} />
        <Education />
        <Skills skills={skills} />
      </main>
      <Footer email="[вписати]" github="[вписати]" />
    </div>
  );
}

export default App;
