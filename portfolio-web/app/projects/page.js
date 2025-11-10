"use client";

import React, { useState, useEffect } from 'react';
import { Code, Github, ExternalLink, Loader2 } from 'lucide-react';
import { mockData } from '../../data';

export default function ProjectsPage() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const username = mockData.githubUser;

  useEffect(() => {
    const fetchRepos = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=9`);
        
        if (response.status === 404) {
             throw new Error(`Usuário do GitHub "${username}" não encontrado.`);
        }
        if (!response.ok) {
          throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        const relevantRepos = data
          .filter(repo => repo.description && !repo.fork)
          .slice(0, 9);
          
        setRepos(relevantRepos);
      } catch (err) {
        console.error("Erro ao buscar repositórios:", err);
        setError(`Não foi possível carregar os projetos de ${username}. Ocorreu um erro na requisição.`);
        setRepos([
          { id: 101, name: "Portfolio App (Fallback)", description: "Este próprio portfólio desenvolvido em React.", html_url: "#", language: "React", updated_at: new Date().toISOString() },
          { id: 102, name: "Sistema de Gerenciamento", description: "Uma aplicação full-stack para gerenciamento de tarefas.", html_url: "#", language: "TypeScript", updated_at: new Date(Date.now() - 86400000).toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, [username]);

  return (
    <section className="section-padding container">
      <h1 className="title-main">
        <Code size={32} />
        Projetos Desenvolvidos
      </h1>
      <p className="text-center projects-header-description">
        Estes projetos são carregados diretamente do meu GitHub (<span className="text-bold">{username}</span>) utilizando o GitHub API.
      </p>

      {loading && (
        <div className="flex-center loading-container">
          <Loader2 size={32} />
          <span>Carregando projetos do GitHub...</span>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p className="text-bold">{error}</p>
          <p className="margin-top-1">Exibindo dados de exemplo para demonstração.</p>
        </div>
      )}

      <div className="grid grid-lg-3-cols">
        {repos.map((repo) => (
          <div 
            key={repo.id} 
            className="card project-card"
          >
            <div>
              <h2 className="project-title">{repo.name}</h2>
              <p className="project-description">{repo.description || "Descrição não fornecida."}</p>
            </div>
            <div className="project-footer">
              <div className="flex-between project-stats">
                <span className="flex-center project-language">
                  <Code size={16} />
                  {repo.language || 'N/A'}
                </span>
                <span className="project-updated">
                  Atualizado: {new Date(repo.updated_at).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <a 
                href={repo.html_url || "#"} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary btn-full-width"
              >
                <Github size={16} />
                Ver no GitHub 
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}