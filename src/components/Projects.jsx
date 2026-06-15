import { motion } from "framer-motion";
import video from "../assets/demo video-project.mp4";
function Projects() {
  return (
    <motion.section
  id="projects"
  className="projects"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>

      <h2>Featured Project</h2>

      <div className="project-card">

        <div className="project-content">

          <h3>Algorithm Visualization Platform</h3>
          <video
  controls
  width="100%"
>
  <source
    src={video}
    type="video/mp4"
  />
</video>

          <p>
            Live Educational Platform for Machine Learning & Deep Learning Visualization
          </p>

          <div className="project-tech">

            <span>React.js</span>
            <span>TypeScript</span>
            <span>Machine Learning</span>
            <span>CSS</span>

          </div>

          <ul>

            <li>Linear Regression Visualization</li>
            <li>K-Means Clustering</li>
            <li>CNN Demonstrations</li>
            <li>RNN Demonstrations</li>
            <li>Transformer Visualization</li>

          </ul>

          <div className="project-buttons">

            <a
              href="https://algorithm-visualizer-7mt8.vercel.app/"
              target="_blank"
              className="btn"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/amruthakokkirapati/algorithm-visualizer"
              target="_blank"
              className="btn btn-outline"
            >
              GitHub
            </a>

          </div>

        </div>

      </div>

    </motion.section>
  );
}

export default Projects;