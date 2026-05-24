import { SparklesIcon, CodeBracketIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Toko Online",
    description: " e-commerce real-time dengan visualisasi data interaktif, manajemen stok, dan integrasi multi-tenant.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Application"
  },
  {
    title: "PDAM",
    description: "Website Untuk layanan pembayaran AIR.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Supabase"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Application"
  },
 
];

export default function MyProject() {
  return (
    <main className="container mx-auto max-w-6xl px-6 pb-24">
      {/* Page Header */}
      <div className="space-y-4 mb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 rounded-full">
          <SparklesIcon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Showcase</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Proyek <span className="text-blue-500">Pilihan</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
          Kumpulan hasil karya, eksperimen, dan proyek open-source yang saya kembangkan dengan fokus pada performa dan pengalaman pengguna.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <article
            key={idx}
            className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Hover Glow Accent */}
            <div className="absolute inset-0 -z-10 rounded-2xl bg-blue-600/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

            <div>
              {/* Category */}
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-3">
                {project.category}
              </span>

              {/* Title */}
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                {project.title}
              </h2>

              {/* Description */}
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 mb-6">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-semibold rounded-md bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 border-t border-gray-100 dark:border-gray-800 pt-4">
                <a
                  href={project.liveUrl}
                  className="flex items-center gap-1.5 text-sm font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  className="flex items-center gap-1.5 text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <CodeBracketIcon className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}