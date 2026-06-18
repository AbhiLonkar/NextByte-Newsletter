import Section from './article/Section';

export default function Article({ sections }) {
  return (
    <article>
      {sections.map((section, i) => (
        <Section key={section.id} section={section} index={i} />
      ))}
    </article>
  );
}
