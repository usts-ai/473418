import { motion } from 'framer-motion';

interface ProjectCardProps {
  name: string;
  client: string;
  progress: number;
  status: string;
  deadline: string;
  image: string;
  index: number;
}

const ProjectCard = ({
  name,
  client,
  progress,
  status,
  deadline,
  image,
  index,
}: ProjectCardProps) => {
  const statusColors: Record<string, string> = {
    'En cours': 'bg-blue-100 text-blue-800',
    'Terminé': 'bg-green-100 text-green-800',
    'En attente': 'bg-yellow-100 text-yellow-800',
    'Retard': 'bg-red-100 text-red-800',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-4 right-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status] || statusColors['En cours']}`}
          >
            {status}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-4">Client: {client}</p>
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progression</span>
            <span className="font-semibold">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
              className="h-2 rounded-full bg-gradient-to-r from-[#4A90E2] to-[#355E3B]"
            />
          </div>
        </div>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Échéance: {deadline}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#4A90E2] font-semibold hover:underline"
          >
            Voir détails →
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
