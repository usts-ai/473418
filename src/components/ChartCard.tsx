import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ChartCardProps {
  title: string;
  data: number[];
  labels: string[];
  color: string;
  index: number;
}

const ChartCard = ({ title, data, labels, color, index }: ChartCardProps) => {
  const [animatedData, setAnimatedData] = useState(data.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(data);
    }, index * 100 + 300);
    return () => clearTimeout(timer);
  }, [data, index]);

  const maxValue = Math.max(...data, 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>
      <div className="flex items-end justify-between h-64 space-x-2">
        {data.map((value, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div className="w-full flex flex-col items-center justify-end h-full">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(animatedData[i] / maxValue) * 100}%` }}
                transition={{ delay: index * 0.1 + i * 0.05 + 0.3, duration: 0.8 }}
                className="w-full rounded-t-lg"
                style={{
                  backgroundColor: color,
                  minHeight: '4px',
                }}
              />
            </div>
            <span className="text-xs text-gray-600 mt-2 text-center">
              {labels[i]}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ChartCard;
