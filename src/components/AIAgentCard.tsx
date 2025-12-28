import { motion } from 'framer-motion';

interface AIAgentCardProps {
  name: string;
  description: string;
  status: 'actif' | 'inactif';
  recommendations: number;
  index: number;
}

const AIAgentCard = ({
  name,
  description,
  status,
  recommendations,
  index,
}: AIAgentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, x: 5 }}
      className="bg-gradient-to-br from-[#4A90E2] to-[#355E3B] rounded-xl shadow-lg p-6 text-white"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">
            🤖
          </div>
          <div>
            <h3 className="text-xl font-bold">{name}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className={`w-2 h-2 rounded-full ${
                  status === 'actif' ? 'bg-green-300' : 'bg-gray-300'
                }`}
              />
              <span className="text-sm text-white/80">
                {status === 'actif' ? 'Actif' : 'Inactif'}
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="text-white/90 mb-4 text-sm">{description}</p>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/70 text-xs mb-1">Recommandations</p>
          <p className="text-2xl font-bold">{recommendations}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          Voir détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AIAgentCard;
