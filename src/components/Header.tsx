import { motion } from 'framer-motion';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-[#355E3B] shadow-lg sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#4A90E2] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl">A</span>
            </div>
            <span className="text-white font-bold text-lg md:text-xl">
              Architecture Pro
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-6">
            {['Tableau de bord', 'Projets', 'Clients', 'Rapports'].map(
              (item, index) => (
                <motion.button
                  key={item}
                  type="button"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, color: '#D2B48C' }}
                  className="text-white hover:text-[#D2B48C] transition-colors font-medium bg-transparent border-none cursor-pointer"
                >
                  {item}
                </motion.button>
              )
            )}
          </nav>

          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block w-10 h-10 rounded-full bg-[#4A90E2] flex items-center justify-center cursor-pointer"
            >
              <span className="text-white text-sm">👤</span>
            </motion.div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-3"
          >
            {['Tableau de bord', 'Projets', 'Clients', 'Rapports'].map(
              (item) => (
                <button
                  key={item}
                  type="button"
                  className="block text-white hover:text-[#D2B48C] transition-colors py-2 w-full text-left bg-transparent border-none cursor-pointer"
                >
                  {item}
                </button>
              )
            )}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
