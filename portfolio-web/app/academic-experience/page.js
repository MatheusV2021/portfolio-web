import { GraduationCap } from 'lucide-react';
import { ExperienceCard } from '../../components/ExperienceCard';
import { mockData } from '../../data';

export default function AcademicExperiencePage() {
  return (
    <section className="section-padding container">
      <h1 className="title-main">
        <GraduationCap size={32} />
        Experiência Acadêmica
      </h1>
      <div className="flex-col experience-list-container">
        {mockData.academic.map((item, index) => (
          <ExperienceCard
            key={index}
            title={item.title}
            institution={item.institution}
            period={item.period}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}