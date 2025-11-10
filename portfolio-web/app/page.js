import Link from 'next/link';
import { ArrowRight, User } from 'lucide-react';
import { mockData } from '../data';

export default function HomePage() {
  return (
    <section className="flex-center hero-section">
      <div className="text-center hero-content">
        <p className="hero-pre-title">
          Olá, eu sou
        </p>
        <h1 className="hero-title">
          {mockData.name.split(' ')[0]} <span className="hero-title-accent">{mockData.name.split(' ')[1]}</span>
        </h1>
        <h2 className="hero-subtitle">
          {mockData.role}
        </h2>
        <p className="hero-description">
          Transformando ideias em soluções web interativas e responsivas com as melhores práticas de desenvolvimento.
        </p>
        <div className="flex-center hero-actions">
          <Link 
            href="/projects"
            className="btn-primary"
          >
            Ver Projetos
            <ArrowRight size={20} />
          </Link>
          <Link 
            href="/about"
            className="btn-secondary"
          >
            <User size={20} />
            Mais sobre mim
          </Link>
        </div>
      </div>
    </section>
  );
}