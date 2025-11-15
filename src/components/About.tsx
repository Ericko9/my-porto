import { motion } from 'motion/react';
import { Code2, Rocket, Users } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Menulis kode yang bersih, maintainable, dan mengikuti best practices"
    },
    {
      icon: Rocket,
      title: "Fast Performance",
      description: "Mengoptimalkan performa aplikasi untuk pengalaman pengguna terbaik"
    },
    {
      icon: Users,
      title: "User Focused",
      description: "Membangun dengan fokus pada kebutuhan dan pengalaman pengguna"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-gray-900 dark:text-white mb-4">Tentang Saya</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Saya adalah web developer yang passionate dengan pengalaman dalam membangun aplikasi web modern. 
            Saya selalu bersemangat untuk belajar teknologi baru dan menyelesaikan tantangan yang kompleks.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-500/10 dark:bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
