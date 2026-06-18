import Paragraph from './Paragraph';
import PullQuote from './PullQuote';
import ImageBlock from './ImageBlock';
import Statistic from './Statistic';
import Callout from './Callout';
import EditorialList from './EditorialList';
import Footnote from './Footnote';
import SectionHeading from './SectionHeading';

let imageCounter = 1;

export default function Section({ section, index }) {
  return (
    <section
      id={section.id}
      style={{
        paddingBlock: '4rem',
      }}
    >
      <div className="container-editorial">
          {(section.heading || section.subheading) && (
            <SectionHeading
              heading={section.heading}
              subheading={section.subheading}
              sectionNumber={index + 1}
            />
          )}

          {section.body?.map((block, i) => {
            switch (block.type) {
              case 'paragraph':
                return (
                  <Paragraph
                    key={i}
                    text={block.text}
                    isDropCap={block.isDropCap}
                  />
                );

              case 'pullquote':
                return (
                  <PullQuote
                    key={i}
                    text={block.text}
                    attribution={block.attribution}
                    isClosing={block.isClosing}
                  />
                );

              case 'image':
                return (
                  <div
                    key={i}
                    style={
                      block.size === 'wide'
                        ? {
                            marginInline: 'calc(-1 * var(--space-gutter))',
                          }
                        : {}
                    }
                  >
                    <ImageBlock
                      src={block.src}
                      alt={block.alt}
                      caption={block.caption}
                      size={block.size}
                      figNumber={i + 2}
                    />
                  </div>
                );

              case 'statistic':
                return (
                  <Statistic
                    key={i}
                    value={block.value}
                    label={block.label}
                    description={block.description}
                  />
                );

              case 'callout':
                return (
                  <Callout key={i} label={block.label} text={block.text} />
                );

              case 'list':
                return <EditorialList key={i} items={block.items} />;

              case 'footnote':
                return (
                  <Footnote key={i} number={block.number} text={block.text} />
                );

              default:
                return null;
            }
          })}
      </div>
    </section>
  );
}
