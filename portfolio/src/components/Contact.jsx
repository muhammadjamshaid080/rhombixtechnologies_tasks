function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-white px-6"
    >
      <div className="max-w-5xl w-full text-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold">
          Get In <span className="text-blue-400">Touch</span>
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          I’m seeking entry-level or junior-level opportunities, along with internships, freelance projects, and collaborations.
        </p>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          
          {/* Email */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:scale-105 hover:border-blue-400/40 transition duration-300 shadow-lg">
            <p className="text-3xl">📧</p>
            <p className="text-gray-400 mt-3">Email</p>
            <a
              href="mailto:jamshaidd80@gmail.com"
              className="block mt-2 font-semibold hover:text-blue-400 transition"
            >
              jamshaidd80@gmail.com
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:scale-105 hover:border-green-400/40 transition duration-300 shadow-lg">
            <p className="text-3xl">📱</p>
            <p className="text-gray-400 mt-3">WhatsApp</p>
            <a
              href="https://wa.me/923024941607"
              target="_blank"
              rel="noreferrer"
              className="block mt-2 font-semibold hover:text-green-400 transition"
            >
              +92 302 4941607
            </a>
          </div>

          {/* GitHub */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 hover:scale-105 hover:border-purple-400/40 transition duration-300 shadow-lg">
            <p className="text-3xl">💼</p>
            <p className="text-gray-400 mt-3">GitHub</p>
            <a
              href="https://github.com/muhammadjamshaid80"
              target="_blank"
              rel="noreferrer"
              className="block mt-2 font-semibold hover:text-purple-400 transition"
            >
              github.com/muhammadjamshaid80
            </a>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-14">
          <a
            href="mailto:jamshaidd80@gmail.com"
            className="inline-block px-8 py-3 bg-blue-500 hover:bg-blue-600 transition rounded-xl font-semibold shadow-lg hover:shadow-blue-500/30"
          >
            Send Message 🚀
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;