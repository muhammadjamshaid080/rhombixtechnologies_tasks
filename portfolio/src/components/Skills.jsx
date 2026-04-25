import { motion } from "framer-motion";

function Skills() {
  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS / Tailwind", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 88 },
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 78 },
    { name: "MongoDB", level: 82 },
    { name: "MERN Stack", level: 85 },
  ];

  return (
    <section className="py-24 px-6 bg-[#0b0f19] text-white">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold">
          My <span className="text-blue-400">Skills</span>
        </h2>

        <p className="text-gray-400 mt-3">
          A blend of frontend, backend & full-stack development skills
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-10 mt-14">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >

              {/* Circle */}
              <div className="relative w-28 h-28">

                <svg className="w-28 h-28">
                  <circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                    fill="none"
                  />

                  <motion.circle
                    cx="56"
                    cy="56"
                    r="50"
                    stroke="#3b82f6"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="314"
                    strokeDashoffset="314"
                    animate={{
                      strokeDashoffset: 314 - (314 * skill.level) / 100,
                    }}
                    transition={{ duration: 1.2 }}
                  />
                </svg>

                {/* Percentage */}
                <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                  {skill.level}%
                </div>
              </div>

              {/* Name */}
              <p className="mt-4 text-gray-300 font-semibold">
                {skill.name}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;