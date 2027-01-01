function Education() {
  return (
    <section id="education">
      <h2 className="mb-4 font-serif text-2xl font-bold text-indigo-950">
        Освіта
      </h2>
      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-6 shadow-md">
        <article className="py-5">
          <h3 className="font-semibold text-slate-900">
            Національний університет «Львівська політехніка»
          </h3>
          <p className="mt-1 text-slate-600">
            ІКТА, спеціальність «Кібербезпека», 2 курс, група КБ-22з
          </p>
        </article>
        <article className="py-5">
          <h3 className="font-semibold text-slate-900">
            Курс «Безпека в інтернеті під час війни: практичний курс»
          </h3>
          <p className="mt-1 text-slate-600">
            <a
              href="https://prometheus.org.ua"
              className="font-medium text-indigo-700 underline hover:text-orange-700"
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
