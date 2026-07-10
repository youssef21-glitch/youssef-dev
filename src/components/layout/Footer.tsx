import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiMail } from 'react-icons/fi';
import { useData } from '../../context/DataContext';

const socialIcons: Record<string, React.ReactNode> = {
  github: <FiGithub size={20} />,
  linkedin: <FiLinkedin size={20} />,
  twitter: <FiTwitter size={20} />,
  instagram: <FiInstagram size={20} />,
  email: <FiMail size={20} />,
};

export function Footer() {
  const { settings } = useData();
  const { socialLinks } = settings;

  return (
    <footer className="bg-gray-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm">
              {settings.siteName.charAt(0)}
            </div>
            <span className="text-lg font-bold text-white">{settings.siteName}</span>
          </div>

          <div className="flex items-center gap-2">
            {Object.entries(socialLinks).map(([key, url]) =>
              url ? (
                <a
                  key={key}
                  href={key === 'email' ? `mailto:${url}` : url}
                  target={key === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary-600 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  {socialIcons[key]}
                </a>
              ) : null
            )}
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-gray-400">{settings.footerText}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
