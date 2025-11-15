import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

export function Projects() {
  // Data proyek utama
  const projects = [
    {
      id: 1,
      title: "POS - Sri Jaya Keramik",
      description: "Web manajemen penjualan dan inventaris untuk Sri Jaya Keramik. Sistem terintegrasi untuk mengelola stok produk, transaksi penjualan, dan laporan bisnis secara real-time.",
      image: "/foto-projek/1.png",
      tags: ["Vue.js", "Express.js", "MongoDB", "Node.js"],
      liveUrl: "https://pos-yi7c.vercel.app",
      githubUrl: "https://github.com/Ericko9/POS"
    },
    {
      id: 2,
      title: "Sirekap Bawaslu Surabaya",
      description: "Web pembantu sistem rekapitulasi data Bawaslu Daerah Surabaya. Platform untuk memproses dan mengelola data pemilihan dengan akurasi tinggi dan keamanan terjamin.",
      image: "/foto-projek/2.png",
      tags: ["PHP", "Laravel", "Vite", "MySQL"],
      liveUrl: null,
      githubUrl: null,
      private: true
    },
    {
      id: 3,
      title: "Bank Data Internal Bawaslu",
      description: "Web bank data internal Bawaslu Surabaya untuk penyimpanan dan manajemen data terpusat. Sistem database komprehensif dengan akses terkontrol untuk kebutuhan internal organisasi.",
      image: "/foto-projek/3.png",
      tags: ["PHP", "Laravel", "Vite", "MySQL"],
      liveUrl: null,
      githubUrl: null,
      private: true
    }
  ];

  // Mini projects dari GitHub
  const miniProjects = [
    {
      id: 1,
      title: "Mini Project 1",
      description: "Jelajahi lebih banyak mini projects di GitHub saya"
    },
    {
      id: 2,
      title: "Mini Project 2",
      description: "Berbagai eksperimen dan pembelajaran coding"
    },
    {
      id: 3,
      title: "Mini Project 3",
      description: "Kontribusi open source dan side projects"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-gray-900 dark:text-white mb-4">Proyek Saya</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Berikut adalah beberapa proyek web yang telah saya kerjakan. Setiap proyek dibuat dengan dedikasi dan perhatian terhadap detail.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {project.private && (
                  <div className="absolute top-2 right-2 bg-red-500/90 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Private
                  </div>
                )}
                {(project.liveUrl || project.githubUrl) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors"
                      >
                        <ExternalLink className="w-5 h-5 text-gray-900" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors"
                      >
                        <Github className="w-5 h-5 text-gray-900" />
                      </a>
                    )}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Mini Projects & Eksperimen</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            Selain proyek utama, saya juga aktif mengerjakan berbagai mini projects dan eksperimen coding di GitHub. Kunjungi profil GitHub saya untuk melihat lebih banyak karya dan kontribusi.
          </p>
          <a
            href="https://github.com/Ericko9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors font-semibold"
          >
            Kunjungi GitHub Saya
          </a>
        </motion.div>
      </div>
    </section>
  );
}
