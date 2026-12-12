import { motion } from "motion/react";

import DecryptedText from "../components/DecryptedText";
import RevealText from "../components/RevealText";
import GlassCard from "../components/GlassCard";

import {
  Code2,
  BrainCircuit,
  Network,
  Rocket,
} from "lucide-react";

const interests = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems and next-generation AI assistants.",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building functional, creative and interactive digital experiences.",
  },
  {
    icon: Network,
    title: "Connected Systems",
    description:
      "Connecting devices, applications and intelligent technologies.",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "Transforming ambitious ideas into real-world projects.",
  },
];

export default function About() {
  return (
    <section id="about" className="cinematic-about">

      <div className="about-container">

        {/* ANIMATED SECTION LABEL */}

        <motion.div
          className="about-label"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="about-label-line" />

          <DecryptedText
            text="02 / ABOUT ME"
            speed={45}
          />

        </motion.div>

        {/* CINEMATIC ANIMATED HEADING */}

        <h2 className="about-heading">

          <RevealText
            text="I DON'T JUST"
            delay={0.1}
          />

          <br />

          <span className="about-gradient">

            <DecryptedText
              text="WRITE CODE."
              speed={45}
            />

          </span>

          <br />

          <RevealText
            text="I BUILD"
            delay={0.5}
          />

          <br />

          <span className="about-outline">

            <RevealText
              text="EXPERIENCES."
              delay={0.8}
              stagger={0.06}
            />

          </span>

        </h2>

        {/* ANIMATED STATUS INDICATOR */}

        <motion.div
          className="about-status"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <span className="status-dot" />

          <DecryptedText
            text="ALWAYS LEARNING. ALWAYS BUILDING."
            speed={25}
          />

        </motion.div>

        {/* PERSONAL INTRODUCTION */}

        <motion.p
          className="about-description"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          I'm a passionate technology enthusiast
          driven by curiosity, creativity and innovation.

          My interests extend beyond traditional
          software development into artificial
          intelligence, intelligent automation,
          connected devices and immersive digital
          experiences.

          I believe technology should not only solve
          problems, but also redefine what is possible.

        </motion.p>

        {/* ADVANCED INTERACTIVE GLASS CARDS */}

        <div className="about-card-grid">

          {interests.map((item, index) => {
            const Icon = item.icon;

            return (
              <GlassCard
                key={item.title}
                className="about-card"
                index={index}
              >

                {/* CARD NUMBER */}

                <div className="about-card-number">
                  0{index + 1}
                </div>

                {/* FLOATING TECHNOLOGY ICON */}

                <div className="about-card-icon">

                  <Icon
                    size={28}
                    strokeWidth={1.5}
                  />

                </div>

                {/* CARD TITLE */}

                <h3>{item.title}</h3>

                {/* CARD DESCRIPTION */}

                <p>{item.description}</p>

              </GlassCard>
            );
          })}

        </div>

      </div>

    </section>
  );
}