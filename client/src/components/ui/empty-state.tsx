import { motion } from 'framer-motion';

export interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-6xl mb-4"
      >
        {icon}
      </motion.div>

      <h3 className="text-xl font-bold text-[#1C1A16] mb-2">
        {title}
      </h3>

      {description && (
        <p className="text-[#5A5750] max-w-md mb-6">
          {description}
        </p>
      )}

      {action && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          onClick={action.onClick}
          className="px-6 py-2.5 bg-gradient-to-r from-[#C8622E] to-[#E07C3C] text-white font-medium rounded-lg hover:shadow-lg interactive"
        >
          {action.label}
        </motion.button>
      )}
    </motion.div>
  );
}