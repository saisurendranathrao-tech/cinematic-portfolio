import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        ET<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk <ArrowUpRight size={16} />
      </a>
    </nav>
  );
}