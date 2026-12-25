function Footer({ email, github }) {
  return (
    <footer id="contacts">
      <h2>Контакти</h2>
      <address>
        <p>Ел. пошта: {email}</p>
        <p>GitHub: {github}</p>
      </address>
      <p>
        <small>© 2026 Соловйова Маргарита</small>
      </p>
    </footer>
  );
}

export default Footer;
