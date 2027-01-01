function Skills({ skills }) {
  return (
    <section id="skills">
      <h2 className="mb-4 font-serif text-2xl font-bold text-indigo-950 dark:text-indigo-200">
        Навички
      </h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md bg-indigo-100 px-3 py-1.5 font-medium text-indigo-900 transition hover:scale-105 hover:bg-indigo-200 dark:bg-indigo-900 dark:text-indigo-100 dark:hover:bg-indigo-800"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
