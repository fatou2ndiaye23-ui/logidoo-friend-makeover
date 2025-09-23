import React from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import logoImage from '@/assets/logo.png';

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleAuthClick = () => {
    navigate('/auth');
  };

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
          <a href="/#tools" className="nav-link">Outils</a>
          <a href="/#products" className="nav-link">Produits</a>
          <a href="/#about" className="nav-link">Entreprise</a>
          <a href="/#api" className="nav-link">Portail développeur</a>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">
                Bonjour, {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                Se déconnecter
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={handleAuthClick}>
              Se connecter
            </Button>
          )}
          <Button className="btn-gradient hidden md:inline-flex" onClick={() => window.open('mailto:commercial@logidoo.com', '_blank')}>
            Service commercial
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;