import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-gradient-to-r from-muted to-accent/50 border-t border-border mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center space-y-4">

          {/* Description */}
          <p className="text-muted-foreground text-center max-w-md">
            Serving you delicious ideas, one recipe at a time — powered by AI magic and a sprinkle of creativity.
          </p>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-sm text-muted-foreground text-center"
          >
            © 2025 Safwan Khan. All rights reserved.
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
