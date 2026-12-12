import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        {/* INTRODUCTION */}

        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="status-dot" />
          INDEPENDENT DEVELOPER & CREATOR
        </motion.div>

        {/* MAIN HEADING */}

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          BEYOND
          <br />
          <span className="animated-gradient-text">
            THE CODE.
          </span>
        </motion.h1>

        {/* DESCRIPTION */}

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Building intelligence.
          <br />
          Engineering possibilities.
        </motion.p>

        {/* MAGNETIC BUTTONS */}

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.2,
          }}
        >

          <MagneticButton
            href="#projects"
            className="magnetic-primary"
            strength={0.4}
          >
            EXPLORE MY WORK
            <ArrowUpRight size={20} />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="magnetic-secondary"
            strength={0.3}
          >
            CONTACT ME
            <ArrowUpRight size={18} />
          </MagneticButton>

        </motion.div>

      </div>

      {/* HERO BOTTOM BAR */}

      <div className="hero-bottom">

        <span>
          DESIGN × TECHNOLOGY × INNOVATION
        </span>

        <a
          href="#about"
          className="scroll-indicator"
        >
          SCROLL TO EXPLORE
          <ArrowDown size={18} />
        </a>

        <span>01 — 07</span>

      </div>

    </section>
  );
}