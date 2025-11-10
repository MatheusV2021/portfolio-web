"use client";

import Link from 'next/link';
import { Home, User, GraduationCap, Briefcase, Code, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { mockData } from '../data';

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Sobre", href: "/about", icon: User },
  { name: "Acadêmico", href: "/academic-experience", icon: GraduationCap },
  { name: "Profissional", href: "/professional-experience", icon: Briefcase },
  { name: "Projetos", href: "/projects", icon: Code },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link href="/" className="logo">
            {mockData.name.split(' ')[0]}<span>.Dev</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="nav-desktop">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <item.icon size={16} className="icon-margin-right-1" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          
          {/* Mobile Menu Button */}
          <button
            className="menu-btn"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="nav-mobile">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`nav-mobile-link ${isActive ? 'active' : ''}`}
              >
                <item.icon size={20} className="icon-margin-right-2" />
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}