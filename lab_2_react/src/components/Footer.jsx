function Footer({ github }) {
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
      <p className="mt-6 text-indigo-300">
        <small className="text-sm">© 2026 Соловйова Маргарита</small>
      </p>
    </footer>
  );
}

export default Footer;
