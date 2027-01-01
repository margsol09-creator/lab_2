function ExperienceItem({ title, year, place, tasks }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-slate-600">
        <time dateTime={year}>{year}</time>, {place}
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-orange-500">
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceItem;
