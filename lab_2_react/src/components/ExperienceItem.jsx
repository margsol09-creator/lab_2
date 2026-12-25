function ExperienceItem({ title, year, place, tasks }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>
        <time dateTime={year}>{year}</time>, {place}
      </p>
      <ul>
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceItem;
