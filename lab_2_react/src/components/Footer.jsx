import { useEffect, useState } from 'react';

const KEYS = ['userAgent', 'platform'];

function Footer({ github }) {
  const [systemInfo, setSystemInfo] = useState([]);

  useEffect(() => {
    KEYS.forEach((key) => localStorage.setItem(key, navigator[key]));
    setSystemInfo(KEYS.map((key) => [key, localStorage.getItem(key)]));
  }, []);

  return (
    <footer
      id="contacts"
      className="border-t-4 border-orange-400 bg-indigo-950 px-6 py-8 text-indigo-100 md:px-12"
    >
      <h2 className="font-serif text-2xl font-bold text-white">Контакти</h2>
      <address className="mt-3 flex flex-col gap-2 not-italic sm:flex-row sm:gap-8">
        <p>
          GitHub:{' '}
          <a
            href={`https://github.com/${github}`}
            className="text-orange-300 underline hover:text-white"
          >
            {github}
          </a>
        </p>
      </address>
      <h3 className="mt-6 font-semibold text-white">
        Дані браузера й системи з localStorage
      </h3>
      <dl className="mt-2">
        {systemInfo.map(([key, value]) => (
          <div key={key} className="flex flex-col sm:flex-row sm:gap-4">
            <dt className="w-28 shrink-0 text-indigo-300">{key}</dt>
            <dd className="wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-indigo-300">
        <small className="text-sm">© 2026 Соловйова Маргарита</small>
      </p>
    </footer>
  );
}

export default Footer;
