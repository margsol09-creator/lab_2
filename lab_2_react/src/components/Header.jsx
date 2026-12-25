function Header({ name, position, links }) {
  return (
    <header>
      <h1>{name}</h1>
      <p>{position}</p>
      <nav aria-label="Розділи резюме">
        <ul>
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
