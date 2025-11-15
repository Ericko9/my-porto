import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { useEffect, useState } from 'react';

export function WhatsAppButton() {
  const [shouldShake, setShouldShake] = useState(false);

  useEffect(() => {
    // Trigger shake animation every 5 seconds
    const interval = setInterval(() => {
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.a
      href="https://api.whatsapp.com/send?phone=6282151304152"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0 }}
      animate={{ 
        scale: 1,
        rotate: shouldShake ? [0, -10, 10, -10, 10, 0] : 0
      }}
      transition={{
        scale: { delay: 0.5, type: "spring", stiffness: 200 },
        rotate: { duration: 0.5 }
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative">
        {/* Pulse effect */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
        
        {/* Button */}
        <div className="relative w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-colors">
          <Phone className="w-8 h-8 text-white" />
        </div>

        {/* Badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">1</span>
        </div>
      </div>
    </motion.a>
  );
}
