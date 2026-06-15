import { motion } from "framer-motion";
function Skills() {

  const skills = [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "React.js",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Data Structures",
    "Neural Networks",
    "NLP",
    "Generative AI"
  ];

  return (
    <motion.section
  id="skills"
  className="skills"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>

      <h2>Technical Skills</h2>

      <div className="skills-container">

        {skills.map((skill) => (
          <motion.div
  className="skill-card"
  key={skill}
  whileHover={{
    scale: 1.05
  }}
>
  {skill}
</motion.div>
        ))}

      </div>

    </motion.section>
  );
}

export default Skills;