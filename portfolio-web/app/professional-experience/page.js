import { Briefcase } from 'lucide-react';
import { ExperienceCard } from '../../components/ExperienceCard';
import { mockData } from '../../data';

export default function ProfessionalExperiencePage() {
  return (
    <section className="section-padding container">
      <h1 className="title-main">
        <Briefcase size={32} />
        Experiência Profissional
      </h1>
      <div className="flex-col experience-list-container">
        {mockData.professional.map((item, index) => (
          <ExperienceCard
            key={index}
            title={item.title}
            institution={item.company}
            period={item.period}
            responsibilities={item.responsibilities}
          />
        ))}
      </div>
    </section>
  );
}