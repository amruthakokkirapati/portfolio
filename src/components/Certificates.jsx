import { motion } from "framer-motion";
import aws from "../assets/aws.pdf";
import python from "../assets/python.pdf";
import deep from "../assets/deep.pdf";
import nlp from "../assets/nlp.pdf";
function Certificates() {

 const certificates = [
  {
    title: "AWS Generative AI",
    issuer: "AWS",
    link: aws
  },
  {
    title: "Python Programming",
    issuer: "Infosys",
    link: python
  },
  {
    title: "Introduction to Deep Learning",
    issuer: "Infosys",
    link: deep
  },
  {
    title: "Natural Language Processing",
    issuer: "Infosys",
    link: nlp
  }
];

  return (
    <motion.section
  id="certificates"
  className="certificates"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>

      <h2>Certifications</h2>

      <div className="cert-grid">

        {
  certificates.map((cert) => (

    <a
      href={cert.link}
      target="_blank"
      rel="noreferrer"
      className="cert-card"
      key={cert.title}
    >

      <h3>{cert.title}</h3>

      <p>{cert.issuer}</p>

      <p>View Certificate →</p>

    </a>

  ))
}

      </div>

    </motion.section>
  );
}

export default Certificates;
