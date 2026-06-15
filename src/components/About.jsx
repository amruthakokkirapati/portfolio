import { motion } from "framer-motion";
import standing from "../assets/standing.jpeg";

function About() {
  return (
    <motion.section
  id="about"
  className="about"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>

      <div className="about-image">
        <img src={standing} alt="About" />
      </div>

      <div className="about-content">

        <h2>About Me</h2>

        <p>
          I am an Artificial Intelligence and Machine Learning undergraduate
          passionate about building intelligent systems and solving real-world
          challenges through technology.
        </p>

        <p>
          My interests include Machine Learning, Deep Learning,
          Natural Language Processing, Computer Vision,
          and Generative AI.
        </p>

        <p>
          I enjoy transforming complex concepts into practical
          applications while continuously expanding my technical expertise
          through projects and experimentation.
        </p>

      </div>

    </motion.section>
  );
}

export default About;