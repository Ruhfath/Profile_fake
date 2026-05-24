import Image from "next/image";
import Link from "next/link";
import { SparklesIcon, ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import TiltedCard from "@/components/TiltedCard";

// Define technologies with vector SVGs
const technologies = [
  {
    name: "React",
    icon: (
      <svg className="w-4 h-4 text-blue-400 animate-spin-slow duration-[15s]" viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" stroke="currentColor" strokeWidth="1.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" stroke="currentColor" strokeWidth="1.2" />
        <circle r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg className="w-4 h-4 text-black dark:text-white fill-current" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <path d="M127 101.4c-6.2 0-11-4.8-11-11s4.8-11 11-11c6.1 0 10.9 4.8 10.9 11s-4.8 11-10.9 11zm17.9-39.6c-4.4-1.9-8.4-4.8-11.8-8.4L110 75.8V54h-8v72h8v-38l38.2 38.3c5.3-3.6 9.8-8.2 13.4-13.5L129.5 80.5l15.4-18.7z" />
        <path fillRule="evenodd" clipRule="evenodd" d="M90 180c49.7 0 90-40.3 90-90S149.7 0 90 0 0 40.3 0 90s40.3 90 90 90zm0-172c45.3 0 82 36.7 82 82S135.3 172 90 172 8 135.3 8 90s36.7-82 82-82z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg className="w-4 h-4 rounded-[3px] overflow-hidden" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#3178C6" />
        <text x="82" y="82" fill="white" fontFamily="sans-serif" fontWeight="bold" fontSize="38" textAnchor="end">TS</text>
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg className="w-4 h-4 text-cyan-400 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 6.018C12 2.693 14.693 0 18.018 0c1.782 0 3.39.778 4.5 2.018A5.986 5.986 0 0 1 18.018 4H12v2.018zM6.018 12C2.693 12 0 14.693 0 18.018 0 19.8 0.778 21.408 2.018 22.5 3.258 21.39 4 19.782 4 18.018V12h2.018z" />
        <path d="M12 17.982C12 21.307 9.307 24 5.982 24c-1.782 0-3.39-.778-4.5-2.018A5.986 5.986 0 0 1 5.982 20H12v-2.018zM17.982 12c3.325 0 6.018-2.693 6.018-6.018 0-1.782-.778-3.39-2.018-4.5-1.24 1.11-2 2.718-2 4.502V12h-2.018z" />
      </svg>
    ),
  },
  {
    name: "CSS3",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0z" fill="#1572B6" />
        <path d="M12 2.2v19.6l6.8-2.2L20.3 4H12V2.2z" fill="#33A9DC" />
        <path d="M12 7.7H6.9l.3 3.3H12V7.7zM12 14.3H8.9l.2 2 2.9.9V14.3z" fill="#EAEAEA" />
        <path d="M12 7.7v3.3h4.8l-.4 4.5-4.4 1.2v-2.1l2.4-.6.2-2.3H12V7.7z" fill="white" />
      </svg>
    ),
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 pt-24 md:pt-32 relative overflow-hidden">
      {/* Premium Animated Glowing Backgrounds */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] rounded-full bg-blue-400/20 dark:bg-blue-900/10 blur-[120px] animate-pulse duration-[8000ms]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-400/20 dark:bg-purple-900/10 blur-[100px] animate-pulse duration-[10000ms] animation-delay-2000" />
        {/* Subtle grid pattern overlay for high-tech premium feel */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Bio & Intro Column */}
            <div className="space-y-8 order-2 lg:order-1 lg:col-span-7 text-center lg:text-left">
              <div>
                {/* Sparkle Tag */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/20 dark:border-blue-400/20 rounded-full mb-6 animate-fade-in hover:scale-105 transition-transform duration-300">
                  <SparklesIcon className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-spin-slow" />
                  <span className="text-xs md:text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    Available for Freelance &amp; Full-time
                  </span>
                </div>

                {/* Hero Title */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-[1.15] tracking-tight">
                  Hi, Saya Muhammad <br />
                  <span className="text-blue-500 ">
                    Arruhfath
                  </span>
                </h1>

                {/* Profession Subtitle */}
                <p className="text-xl md:text-2xl font-bold text-gray-700 dark:text-gray-300">
                  Front-end Developer |{" "}
                  <span className="text-blue-600 dark:text-blue-400">React</span> &amp;{" "}
                  <span className="text-purple-600 dark:text-purple-400">Next.js</span> Specialist
                </p>
              </div>

              {/* Bio Description */}
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Saya mengembangkan aplikasi web berkinerja tinggi, responsif, dan bernilai seni tinggi. Dengan fokus pada optimasi performa serta desain UI/UX premium untuk memberikan pengalaman terbaik kepada pengguna.
              </p>

              {/* Technology badging with real SVG Logos */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 pt-2">
                {technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gray-50 dark:bg-slate-900/60 text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-800 hover:border-purple-500/50 hover:bg-purple-500/5 dark:hover:bg-purple-500/10 hover:scale-105 transition-all duration-300 shadow-sm cursor-default"
                  >
                    {tech.icon}
                    {tech.name}
                  </span>
                ))}
              </div>

              {/* Hero Call-To-Actions & Social Link */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  href="/contact"
                  className="group flex items-center gap-2 px-7 py-4 rounded-2xl text-sm font-bold text-white bg-blue-600 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <EnvelopeIcon className="w-5 h-5  group-hover:animate-bounce" />
                  Hubungi Saya
                </Link>
                <Link
                  href="/Myproject"
                  className="group flex items-center gap-2 px-7 py-4 rounded-2xl text-sm font-bold bg-white dark:bg-slate-900 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  Lihat Proyek
                  <ArrowRightIcon className="w-4 h-4 text-gray-500 group-hover:translate-x-1.5 transition-transform duration-300" />
                </Link>

                {/* Premium GitHub Icon Link */}
                <a
                  href="https://github.com/Ruhfath"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center w-[54px] h-[54px] rounded-2xl bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-gray-900 dark:hover:border-white hover:text-gray-900 dark:hover:text-white hover:scale-105 active:scale-95 transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Premium Photo Grid Column with 3D/Hover Effects */}
            <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center relative">
              <div className="relative group w-[260px] h-[340px] sm:w-[300px] sm:h-[400px] md:w-[340px] md:h-[450px]">
                {/* 3D Backdrop Shadow Layer */}
                <div className="absolute inset-0 bg-blue-600 rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 animate-pulse duration-4000 transition-opacity" />

                {/* Decorative outer abstract ring */}
                <div className="absolute -inset-3 rounded-[32px] border border-dashed border-purple-500/30 group-hover:border-purple-500/60 animate-spin-slow duration-[30s] pointer-events-none" />

                {/* Floating Interactive Badge 1: React logo or Text */}
                <div className="absolute -top-4 -right-4 z-20 flex items-center gap-1.5 px-3 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/50 shadow-lg animate-float">
                  <span className="flex w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-gray-800 dark:text-gray-200">
                    Active Code 🚀
                  </span>
                </div>

                {/* Floating Interactive Badge 2: Open to Hire */}
                <div className="absolute -bottom-4 -left-4 z-20 flex items-center gap-1.5 px-3 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/50 shadow-lg animate-float animation-delay-2000">
                  <span className="text-xs">💼</span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-gray-800 dark:text-gray-200">
                    Open for Projects
                  </span>
                </div>

                {/* Main Profile Container using TiltedCard */}
                <div className="w-full h-full relative z-10">
                  <TiltedCard
                    imageSrc="/image/profile.jpg"
                    altText="Muhammad Arruhfath"
                    captionText="Muhammad Arruhfath"
                    containerHeight="100%"
                    containerWidth="100%"
                    imageHeight="100%"
                    imageWidth="100%"
                    rotateAmplitude={12}
                    scaleOnHover={1.05}
                    showMobileWarning={false}
                    showTooltip={true}
                    displayOverlayContent={true}
                    overlayContent={
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />
                    }
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Quick Statistics Banner */}
          {/* <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-gray-50/50 dark:bg-slate-900/30 backdrop-blur-md border border-gray-100 dark:border-gray-900/50 shadow-sm">
            {[
              { num: "1+", label: "Tahun Pengalaman" },
              { num: "2+", label: "Proyek Selesai" },
              { num: "100%", label: "Skor Lighthouse" },
              { num: "10+", label: "Klien Puas" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center space-y-1">
                <span className="text-3xl md:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                  {stat.num}
                </span>
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div> */}

        </div>
      </section>
    </main>
  );
}
