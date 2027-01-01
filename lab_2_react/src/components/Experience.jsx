import ExperienceItem from './ExperienceItem';

function Experience({ items }) {
  return (
    <section id="experience" className="md:row-span-2">
      <h2 className="mb-4 font-serif text-2xl font-bold text-indigo-950 dark:text-indigo-200">
        Досвід
      </h2>
      <div className="flex flex-col gap-5">
        {items.map((item) => (
          <ExperienceItem key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

export default Experience;
