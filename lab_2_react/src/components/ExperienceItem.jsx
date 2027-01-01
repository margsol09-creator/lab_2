function ExperienceItem({ title, year, place, tasks }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-slate-600 dark:text-slate-400">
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
