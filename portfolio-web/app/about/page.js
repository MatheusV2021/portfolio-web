import { User } from 'lucide-react';
import { mockData } from '../../data';
import * as LucideIcons from 'lucide-react';

const getIconComponent = (name) => {
    const iconName = name.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
    if (iconName === 'react') return LucideIcons.Zap; 
    return LucideIcons[iconName] || LucideIcons.Square;
};

export default function AboutPage() {
  return (
    <section className="section-padding container">
      <h1 className="title-main">
        <User size={32} />
        Sobre Mim
      </h1>
      
      <div className="grid grid-2-cols-mb">
        <div className="md-col-span-2">
          <p className="about-description">
            {mockData.about.description}
          </p>
          <p className="about-description">
            Minha abordagem é focada na experiência do usuário (UX) e na performance, garantindo que as aplicações sejam rápidas, acessíveis e fáceis de usar.
          </p>
        </div>
        <div className="card about-details-card">
          <h2>Detalhes Pessoais</h2>
          <p><span className="label">Nome:</span> {mockData.name}</p>
          <p><span className="label">Email:</span> matheus.00000855216@unicap.br</p>
          <p><span className="label">Localização:</span> Pernambuco, Brasil</p>
        </div>
      </div>

      <h2 className="tech-title">
        Tecnologias & Módulos Utilizados
      </h2>
      <div className="grid grid-lg-3-cols">
        {mockData.about.technologies.map((tech) => {
            const IconComponent = getIconComponent(tech.icon);
            return (
                <div key={tech.name} className="card tech-card">
                    <IconComponent size={32} className="icon-margin-right-3 margin-bottom-2" />
                    <p className="tech-name">{tech.name}</p>
                    <p className="tech-category">{tech.category}</p>
                </div>
            );
        })}
      </div>
    </section>
  );
}