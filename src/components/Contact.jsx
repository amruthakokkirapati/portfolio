import { motion } from "framer-motion";
function Contact() {
  return (
    <motion.section
  id="contact"
  className="contact"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>

      <h2>Let's Connect</h2>

      <div className="contact-links">

        <a href="mailto:kokkirapatiamruthavarshini@gmail.com">
          Email Me
        </a>

        <a
          href="https://github.com/amruthakokkirapati"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/amruthakokkirapati"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

      </div>

    </motion.section>
  );
}

export default Contact;