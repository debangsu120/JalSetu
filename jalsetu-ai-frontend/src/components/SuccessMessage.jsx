import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export const SuccessMessage = ({ message, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed top-4 right-4 z-50 max-w-md"
    >
      <div className="bg-green-500/20 border border-green-500/40 rounded-lg p-4 text-green-200 shadow-lg backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
          <p className="text-sm">{message}</p>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-auto text-green-300 hover:text-green-100 transition-colors"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
