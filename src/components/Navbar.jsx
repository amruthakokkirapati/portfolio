import resume from "../assets/resume.pdf";
function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Amrutha
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certificates">Certificates</a></li>
        <li><a href="#contact">Contact</a></li>
        <li>
  <a
    href={resume}
    download
    className="resume-nav"
  >
    Resume
  </a>
</li>
      </ul>

    </nav>
  );
}

export default Navbar;