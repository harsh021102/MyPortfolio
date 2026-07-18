import Section from '../Layout/Section';
import TimelineItem from './TimelineItem';
import { experience } from '../../data/experience';

const ExperienceTimeline = () => (
  <Section
    id="experience"
    eyebrow="Career"
    title="Experience"
    description="Where I've worked and what I've built."
  >
    <ol className="mx-auto max-w-2xl">
      {experience.map((item, index) => (
        <TimelineItem key={item.id} item={item} isLast={index === experience.length - 1} />
      ))}
    </ol>
  </Section>
);

export default ExperienceTimeline;
