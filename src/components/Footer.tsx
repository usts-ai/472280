import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Instagram', icon: '📷' },
    { name: 'Facebook', icon: '👥' },
    { name: 'Pinterest', icon: '📌' },
    { name: 'Twitter', icon: '🐦' },
  ];

  const footerLinks = {
    boutique: ['Nouveautés', 'Meilleures ventes', 'Collections', 'Cadeaux'],
    service: ['Livraison', 'Retours', 'FAQ', 'Contact'],
    entreprise: ['À propos', 'Carrières', 'Presse', 'Blog'],
    legal: ['Mentions légales', 'CGV', 'Politique de confidentialité', 'Cookies'],
  };

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-bold mb-4"
            >
              Lumière d'Élégance
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 mb-6 max-w-md"
            >
              Des bougies de luxe artisanales, créées avec passion pour illuminer
              vos moments les plus précieux.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-xl hover:bg-[#E60023] transition-colors duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">
                {category === 'boutique'
                  ? 'Boutique'
                  : category === 'service'
                  ? 'Service Client'
                  : category === 'entreprise'
                  ? 'Entreprise'
                  : 'Légal'}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#E60023' }}
                      className="text-gray-400 hover:text-white transition-colors duration-300 text-sm block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-800 pt-8 mt-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Lumière d'Élégance. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <motion.a
                href="#"
                whileHover={{ color: '#E60023' }}
                className="hover:text-white transition-colors duration-300"
              >
                Mentions légales
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#E60023' }}
                className="hover:text-white transition-colors duration-300"
              >
                CGV
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#E60023' }}
                className="hover:text-white transition-colors duration-300"
              >
                Confidentialité
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
