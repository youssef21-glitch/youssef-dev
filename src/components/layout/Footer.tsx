import { Link } from 'react-router-dom';
import { Code2, Briefcase, MessageCircle, Camera, Mail, Phone, MapPin } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

const socialLinks = [
  { icon: Code2, href: 'social.github', label: 'GitHub' },
  { icon: Briefcase, href: 'social.linkedin', label: 'LinkedIn' },
  { icon: MessageCircle, href: 'social.facebook', label: 'Facebook' },
  { icon: Camera, href: 'social.instagram', label: 'Instagram' },
];

export default function Footer() {
  const { content } = useData();
  const year = new Date().getFullYear();

  const getSocialUrl = (key: string) => {
    const map: Record<string, string> = {
      'social.github': content.social.github,
      'social.linkedin': content.social.linkedin,
      'social.facebook': content.social.facebook,
      'social.instagram': content.social.instagram,
    };
    return map[key] || '#';
  };

  return (
    <footer className="relative bg-gray-50 dark:bg-dark-surface border-t border-gray-200 dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
                Y
              </div>
              <span className="font-bold text-lg text-gray-900 dark:text-white">
                {content.profile.name}
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {content.profile.title}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={getSocialUrl(social.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary hover:border-primary/30 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {content.services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href={`mailto:${content.contact.email}`} className="hover:text-primary transition-colors">
                  {content.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <a href={`tel:${content.contact.phone}`} className="hover:text-primary transition-colors">
                  {content.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span>{content.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500 dark:text-gray-500">
            &copy; {year} {content.profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
