function Header({ name, position, links, theme, onToggleTheme }) {
  return (
    <header className="bg-indigo-950 px-6 py-10 text-white md:px-12 md:py-14">
      <h1 className="font-serif text-3xl font-bold tracking-wide md:text-5xl">
        {name}
      </h1>
      <p className="mt-3 text-lg text-indigo-200">{position}</p>
      <nav aria-label="Розділи резюме" className="mt-8">
        <ul className="flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="block rounded-lg border-2 border-indigo-400 px-4 py-1.5 transition hover:border-orange-400 hover:bg-orange-400 hover:text-indigo-950 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        onClick={onToggleTheme}
        className="mt-5 cursor-pointer rounded-lg bg-orange-400 px-4 py-2 font-medium text-indigo-950 transition hover:bg-orange-300"
      >
        {theme === 'dark' ? 'Увімкнути денну тему' : 'Увімкнути нічну тему'}
      </button>
    </header>
  );
}

export default Header;
