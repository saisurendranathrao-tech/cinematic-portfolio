import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";


export default function Hero() {
  return (
    <section className="hero" id="home">
      

      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="status-dot" />
          INDEPENDENT DEVELOPER & CREATOR
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          BEYOND
          <br />
          <span>THE CODE.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Building intelligence.
          <br />
          Engineering possibilities.
        </motion.p>

        <motion.a
          href="#projects"
          className="hero-button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Explore My Work
          <ArrowUpRight size={20} />
        </motion.a>
      </div>

      <div className="hero-bottom">
        <span>DESIGN × TECHNOLOGY × INNOVATION</span>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE
          <ArrowDown size={18} />
        </a>

        <span>01 — 07</span>
      </div>
    </section>
  );
}