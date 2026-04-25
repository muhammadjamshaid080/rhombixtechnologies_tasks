function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-white px-6 relative overflow-hidden">

      {/* background glow */}
      <div className="absolute w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-20 top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>

      {/* card */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 max-w-3xl text-center shadow-2xl mt-24">

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Muhammad Jamshaid
          </span>
          👋
        </h1>

        <p className="mt-6 text-lg text-gray-300">
          BSCS Graduate & MERN Stack Developer building modern, scalable web apps.
        </p>

        <p className="mt-4 text-gray-400">
          Skilled in <span className="text-white">React, Node.js, Express, MongoDB</span> and passionate about clean UI/UX using Tailwind CSS.
        </p>

        <p className="mt-4 text-gray-400">
          Currently working on <span className="text-white font-semibold">Law Sphere</span> and AI-based projects.
        </p>

        <p className="mt-4 text-gray-400">
          🚀 <span className="text-white font-semibold">Open to join software roles</span> (Internship / Junior Developer)
        </p>

        {/* badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-white/10 border border-white/10 rounded-full text-sm">
            React Developer
          </span>
          <span className="px-4 py-2 bg-white/10 border border-white/10 rounded-full text-sm">
            MERN Stack
          </span>
          <span className="px-4 py-2 bg-white/10 border border-white/10 rounded-full text-sm">
            Law Sphere Project
          </span>
          <span className="px-4 py-2 bg-green-500/20 border border-green-400/30 rounded-full text-sm text-green-300">
            Available to Work
          </span>
        </div>

        {/* buttons */}
        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          {/* View Projects */}
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold hover:scale-105 transition"
          >
            View Projects
          </a>

          {/* Contact Me */}
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
          >
            Contact Me
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;