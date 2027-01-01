function About() {
  return (
    <section
      id="about"
      className="rounded-xl bg-orange-100 p-6 text-lg leading-relaxed md:col-span-2 dark:bg-indigo-900"
    >
      <h2 className="mb-2 font-serif text-2xl font-bold text-indigo-950 dark:text-indigo-200">
        Про мене
      </h2>
      <p>
        Вивчаю веброзробку та основи інтернет-безпеки. Моя мета – навчитися
        створювати{' '}
        <strong className="text-orange-800 dark:text-orange-300">зрозумілі й доступні</strong>{' '}
        вебсторінки.
      </p>
    </section>
  );
}

export default About;
