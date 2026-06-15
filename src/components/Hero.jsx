import { motion } from "framer-motion";
import profile from "../assets/picture1.jpeg";
import resume from "../assets/resume.pdf";

function Hero() {
  return (
    <motion.section
  className="hero"
  id="home"
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>

      <div className="hero-left">

        <h1>
          Kokkirapati Amrutha Varshini
        </h1>

        <h2>
          AI & Machine Learning Developer
        </h2>

        <p>
         Passionate AI & Machine Learning undergraduate focused on building intelligent systems, visualizing complex algorithms, and creating impactful technology solutions through innovation, research, and continuous learning. </p>
       <div className="hero-buttons">

  <a
    href={resume}
    download
    className="btn"
  >
    Download Resume
  </a>

  <a
    href="https://algorithm-visualizer-7mt8.vercel.app/"
    target="_blank"
    className="btn btn-outline"
  >
    Live Demo
  </a>

</div>
      </div>

      <div className="hero-right">
        <img src={profile} alt="Profile" />
      </div>

    </motion.section>
  )
};

export default Hero;