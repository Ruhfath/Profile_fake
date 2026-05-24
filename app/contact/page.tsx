import { SparklesIcon, EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function Contact() {
  return (
    <main className="container mx-auto max-w-6xl px-6 pb-24">
      {/* Page Header */}
      <div className="space-y-4 mb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-pink-100 dark:bg-pink-900/30 rounded-full">
          <SparklesIcon className="w-4 h-4 text-pink-600 dark:text-pink-400" />
          <span className="text-xs font-semibold text-pink-600 dark:text-pink-400 uppercase tracking-wider">Get In Touch</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Hubungi <span className="text-blue-500">Saya</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
          Ada ide proyek menarik atau ingin berkolaborasi? Kirimkan pesan Anda dan mari kita wujudkan ide hebat bersama.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Contact Info Cards */}
        <div className="space-y-6 lg:col-span-1">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 shadow-sm flex items-start gap-4">
            <span className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
              <EnvelopeIcon className="w-6 h-6" />
            </span>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Email</h3>
              <a href="mailto:arruhfath@example.com" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                arruhfath@example.com
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 shadow-sm flex items-start gap-4">
            <span className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400">
              <PhoneIcon className="w-6 h-6" />
            </span>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Telepon</h3>
              <a href="tel:+628123456789" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                +62 812-3456-789
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 shadow-sm flex items-start gap-4">
            <span className="p-3 rounded-xl bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400">
              <MapPinIcon className="w-6 h-6" />
            </span>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Lokasi</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Malang, Jawa timur ,Indonesia
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 p-8 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 shadow-sm relative">
          {/* subtle decorative background gradient */}
          <div className="absolute inset-0 -z-10 rounded-2xl bg-blue-600/5" />

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-gray-700 dark:text-gray-300">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold text-gray-700 dark:text-gray-300">Alamat Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-bold text-gray-700 dark:text-gray-300">Subjek</label>
              <input
                type="text"
                id="subject"
                required
                placeholder="Ada yang bisa saya bantu?"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold text-gray-700 dark:text-gray-300">Pesan</label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Tuliskan detail ide atau pesan Anda di sini..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3.5 rounded-xl font-extrabold text-white bg-blue-500 hover:shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}