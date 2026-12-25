import ExperienceItem from './ExperienceItem';

function Experience({ items }) {
  return (
    <section id="experience">
      <h2>Досвід</h2>
      {items.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </section>
  );
}

export default Experience;
