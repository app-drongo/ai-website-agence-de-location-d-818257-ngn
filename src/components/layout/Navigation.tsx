'use client';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Car } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { navigateTo } = useSmartNavigation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Notre Flotte', href: '#car-fleet' },
  ];

  const handleNavClick = (href: string) => {
    navigateTo(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <section
      id="navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => handleNavClick('#hero')}
            >
              <div className="p-2 bg-primary rounded-lg group-hover:bg-primary/90 transition-colors">
                <Car className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span
                  data-editable="company-name"
                  className="text-lg font-bold text-foreground group-hover:text-primary transition-colors"
                >
                  AutoLux
                </span>
                <span
                  data-editable="company-tagline"
                  className="text-xs text-muted-foreground hidden sm:block"
                >
                  Location Premium
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map(item => (
                <Button
                  key={item.href}
                  variant="ghost"
                  className="text-foreground hover:text-primary hover:bg-accent/50 px-4 py-2 rounded-lg font-medium transition-all duration-200"
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </Button>
              ))}

              {/* CTA Button */}
              <Button
                className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-medium shadow-sm hover:shadow-md transition-all duration-200"
                onClick={() => handleNavClick('#car-fleet')}
              >
                <span data-editable="cta-text">Réserver</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2 text-foreground hover:text-primary hover:bg-accent/50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map(item => (
                <Button
                  key={item.href}
                  variant="ghost"
                  className="w-full justify-start text-foreground hover:text-primary hover:bg-accent/50 px-4 py-3 rounded-lg font-medium transition-all duration-200"
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </Button>
              ))}

              {/* Mobile CTA */}
              <div className="pt-2 border-t border-border">
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-lg font-medium shadow-sm transition-all duration-200"
                  onClick={() => handleNavClick('#car-fleet')}
                >
                  <span data-editable="mobile-cta-text">Réserver Maintenant</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
