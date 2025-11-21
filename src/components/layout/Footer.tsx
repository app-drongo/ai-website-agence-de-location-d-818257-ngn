'use client';
import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Car, MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

interface FooterData {
  company: Array<{ label: string; href: string }>;
  legal: Array<{ label: string; href: string }>;
  social: Array<{ platform: string; href: string; icon: React.ComponentType<any> }>;
}

interface FooterProps {
  footerData?: FooterData;
}

export default function Footer({ footerData }: FooterProps) {
  const defaultFooterData: FooterData = {
    company: [
      { label: 'À Propos', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    legal: [
      { label: 'Conditions Générales', href: '#terms' },
      { label: 'Politique de Confidentialité', href: '#privacy' },
    ],
    social: [
      { platform: 'Facebook', href: '#facebook', icon: Facebook },
      { platform: 'Instagram', href: '#instagram', icon: Instagram },
    ],
  };

  const data = footerData || defaultFooterData;

  return (
    <section id="footer" className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Car className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-foreground" data-editable="brand-name">
                AutoLux
              </span>
            </div>
            <p
              className="text-muted-foreground text-lg leading-relaxed mb-6 max-w-md"
              data-editable="brand-description"
            >
              Votre partenaire de confiance pour la location de véhicules premium. Découvrez notre
              flotte exceptionnelle et vivez une expérience de conduite inoubliable.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span data-editable="address">123 Avenue des Champs-Élysées, 75008 Paris</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span data-editable="phone">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span data-editable="email">contact@autolux.fr</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4" data-editable="company-title">
              Entreprise
            </h3>
            <ul className="space-y-3">
              {data.company.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4" data-editable="legal-title">
              Légal
            </h3>
            <ul className="space-y-3">
              {data.legal.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            <span data-editable="copyright">© 2024 AutoLux. Tous droits réservés.</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">Suivez-nous:</span>
            <div className="flex gap-3">
              {data.social.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-center justify-center w-9 h-9 bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground rounded-lg transition-all duration-200 hover:scale-105"
                    aria-label={`Suivez-nous sur ${item.platform}`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
