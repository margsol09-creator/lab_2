function Education() {
  return (
    <section id="education">
      <h2 className="mb-4 font-serif text-2xl font-bold text-indigo-950 dark:text-indigo-200">
        Освіта
      </h2>
      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-6 shadow-md dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-800">
        <article className="py-5">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Національний університет «Львівська політехніка»
          </h3>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            ІКТА, спеціальність «Кібербезпека», 2 курс, група КБ-22з
          </p>
        </article>
        <article className="py-5">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Курс «Безпека в інтернеті під час війни: практичний курс»
          </h3>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            <a
              href="https://prometheus.org.ua"
              className="font-medium text-indigo-700 underline dark:text-indigo-300 hover:text-orange-700"
            >
              Prometheus
            </a>
            , <time dateTime="2026-12-17">17.12.2026</time>, 15 годин
          </p>
        </article>
      </div>
    </section>
  );
}

export default Education;
