import React from 'react';
import { Button } from '@/components/ui/button';
import logoImage from '@/assets/logo.png';

const Header = () => {
  return (
    <header className="bg-background border-b border-border px-4 py-4">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logoImage} alt="Logidoo" className="h-8 w-auto" />
          <span className="text-2xl font-bold text-foreground">logidoo</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="/track" className="nav-link">Suivre mon colis</a>
          <a href="/quote" className="nav-link">Demande de cotation</a>
          <a href="#tools" className="nav-link">Outils</a>
          <a href="#products" className="nav-link">Produits</a>
          <a href="#enterprise" className="nav-link">Entreprise</a>
          <a href="#developer" className="nav-link">Portail développeur</a>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            Se connecter
          </Button>
          <Button className="btn-gradient hidden md:inline-flex">
            Service commercial
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;