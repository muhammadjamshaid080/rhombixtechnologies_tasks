function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6 bg-[#0b0f19] text-white"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold">
          My <span className="text-blue-400">Projects</span>
        </h2>

        <p className="text-gray-400 mt-3">
          Some of the work I have built using MERN Stack & React
        </p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {/* Project 1 */}
          <a
            href="https://e-dtech-platform-7n8i.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-xl block"
          >
            <h3 className="text-xl font-semibold text-blue-400">
              Law Sphere / E-DTech Platform
            </h3>
            <p className="text-gray-400 mt-2">
              Full-stack MERN platform for managing digital services and legal solutions.
            </p>
            <p className="text-blue-300 mt-3 text-sm">
              🔗 Live Demo
            </p>
          </a>

          {/* Project 2 */}
          <a
            href="https://github.com/muhammadjamshaid080/Heart-Disease-Model"
            target="_blank"
            rel="noreferrer"
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-xl block"
          >
            <h3 className="text-xl font-semibold text-purple-400">
              Heart Disease Prediction App
            </h3>
            <p className="text-gray-400 mt-2">
              Machine learning + Streamlit project for predicting heart disease risk.
            </p>
            <p className="text-purple-300 mt-3 text-sm">
              🔗 GitHub Repository
            </p>
          </a>

          {/* Project 3 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-xl">
            <h3 className="text-xl font-semibold text-green-400">
              Portfolio Website
            </h3>
            <p className="text-gray-400 mt-2">
              Personal developer portfolio built with React and Tailwind CSS.
            </p>
            <p className="text-gray-500 mt-3 text-sm">
              🔒 Private / This Website
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Projects;