import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Facebook', icon: '📘' },
    { name: 'Instagram', icon: '📷' },
  ];

  const footerLinks = [
    { title: 'Navigation', links: ['Accueil', 'Projets', 'Services', 'Contact'] },
    { title: 'Légal', links: ['Mentions légales', 'CGV', 'Politique de confidentialité'] },
    { title: 'Support', links: ['FAQ', 'Documentation', 'Assistance'] },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-[#7D7D7D] text-white mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-xl font-bold mb-4 text-[#D2B48C]"
            >
              Architecture Pro
            </motion.h3>
            <p className="text-gray-300 text-sm">
              Solutions innovantes pour la gestion de projets d'architecture et
              de maîtrise d'œuvre.
            </p>
          </div>

          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold mb-4 text-[#D2B48C]">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.button
                      type="button"
                      whileHover={{ x: 5, color: '#D2B48C' }}
                      className="text-gray-300 hover:text-[#D2B48C] transition-colors text-sm block bg-transparent border-none cursor-pointer text-left w-full"
                    >
                      {link}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-sm">
              © 2024 Architecture Pro. Tous droits réservés.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  type="button"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-[#4A90E2] rounded-full flex items-center justify-center text-lg hover:bg-[#D2B48C] transition-colors border-none cursor-pointer"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
