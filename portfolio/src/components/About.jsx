function About() {
  return (
    <section
      id="about"   // ✅ THIS LINE ADD KARO
      className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-white px-6 scroll-mt-24"
    >
  
      <div className="max-w-5xl backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 shadow-2xl">

        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-6">
          About <span className="text-blue-400">Me</span>
        </h2>

        {/* Intro */}
        <p className="text-gray-300 text-lg leading-8 text-center">
          I am <span className="text-white font-semibold">Muhammad Jamshaid</span>, a
          <span className="text-white font-semibold"> BSCS Graduate</span> and passionate
          <span className="text-white font-semibold"> MERN Stack Developer</span> who enjoys
          building modern, scalable, and real-world web applications.
        </p>

        {/* Skills intro */}
        <p className="mt-5 text-gray-400 text-center">
          I specialize in <span className="text-white">React, Node.js, Express, MongoDB</span> and
          focus on writing clean code and building responsive UI using
          <span className="text-white"> Tailwind CSS</span>.
        </p>

        {/* Projects / Focus */}
        <p className="mt-5 text-gray-400 text-center">
          Currently working on <span className="text-white font-semibold">Law Sphere</span>, a full-stack legal platform,
          while improving my skills in backend architecture and real-world application development.
        </p>

        {/* Status */}
        <p className="mt-5 text-center">
          🚀 <span className="text-green-400 font-semibold">Open to Software Roles</span> (Internship / Junior MERN Developer)
        </p>

        {/* Highlights */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 text-center">

          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-400">Frontend</h3>
            <p className="text-gray-400 mt-2">React, Tailwind CSS, UI/UX Design</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-purple-400">Backend</h3>
            <p className="text-gray-400 mt-2">Node.js, Express, REST APIs</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-green-400">Database</h3>
            <p className="text-gray-400 mt-2">MongoDB, Data Modeling</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;