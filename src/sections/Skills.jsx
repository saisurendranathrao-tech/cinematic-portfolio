import { useState, useRef, useEffect } from "react";

import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  Terminal,
  BrainCircuit,
  Globe,
  Database,
  Network,
  Cpu,
  GitBranch,
  Layers,
  Mic,
  Monitor,
  Zap,
  Activity,
} from "lucide-react";

import GlassCard from "../components/GlassCard";
import DecryptedText from "../components/DecryptedText";
import RevealText from "../components/RevealText";

const categories = [
  "All",
  "Programming",
  "Web Development",
  "AI & Automation",
  "Tools",
];

const skills = [
  {
    name: "Python",
    category: "Programming",
    icon: Terminal,
    color: "#FFD43B",
    description: "Automation and intelligent systems",
  },
  {
    name: "Java",
    category: "Programming",
    icon: Code2,
    color: "#FF7043",
    description: "Object-oriented programming",
  },
  {
    name: "JavaScript",
    category: "Programming",
    icon: Code2,
    color: "#F7DF1E",
    description: "Interactive applications",
  },
  {
    name: "React",
    category: "Web Development",
    icon: Layers,
    color: "#61DAFB",
    description: "Modern user interfaces",
  },
  {
    name: "HTML & CSS",
    category: "Web Development",
    icon: Globe,
    color: "#FF7043",
    description: "Responsive digital experiences",
  },
  {
    name: "Three.js",
    category: "Web Development",
    icon: Cpu,
    color: "#C7E7FF",
    description: "Immersive 3D experiences",
  },
  {
    name: "Artificial Intelligence",
    category: "AI & Automation",
    icon: BrainCircuit,
    color: "#A855F7",
    description: "Intelligent applications",
  },
  {
    name: "Voice Automation",
    category: "AI & Automation",
    icon: Mic,
    color: "#00FFD1",
    description: "Voice-controlled assistants",
  },
  {
    name: "Networking",
    category: "AI & Automation",
    icon: Network,
    color: "#00BFFF",
    description: "Connected device systems",
  },
  {
    name: "Git & GitHub",
    category: "Tools",
    icon: GitBranch,
    color: "#FF7043",
    description: "Version control",
  },
  {
    name: "VS Code",
    category: "Tools",
    icon: Monitor,
    color: "#168CFF",
    description: "Development environment",
  },
  {
    name: "SQL",
    category: "Tools",
    icon: Database,
    color: "#00E5C3",
    description: "Database fundamentals",
  },
];

// ANIMATED STATISTICS COMPONENT

function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const reducedMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return;

    let frame;
    let start;

    const duration = 1500;

    function animate(timestamp) {
      if (start === undefined) {
        start = timestamp;
      }

      const progress = Math.min(
        (timestamp - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(eased * value));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    }

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [inView, value, reducedMotion]);

  return (
    <span ref={ref}>
      {reducedMotion ? value : count}
      {suffix}
    </span>
  );
}

// MAIN SKILLS SECTION

export default function Skills() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const reducedMotion = useReducedMotion();

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          (skill) =>
            skill.category === activeCategory
        );

  return (
    <section
      id="skills"
      className="cinematic-skills"
    >
      <div className="skills-container">

        {/* SECTION LABEL */}

        <div className="about-label">
          <span className="about-label-line" />

          <DecryptedText
            text="03 / CAPABILITIES"
            speed={35}
          />
        </div>

        {/* MAIN HEADING */}

        <h2 className="skills-heading">

          <RevealText text="ENGINEERING" />

          <br />

          <span className="about-gradient">
            INTELLIGENCE.
          </span>

        </h2>

        <p className="skills-description">
          A growing collection of technologies,
          tools and capabilities used to transform
          ideas into intelligent digital experiences.
        </p>

        {/* STATISTICS */}

        <div className="skills-stats">

          <div className="skills-stat">
            <Cpu size={22} />

            <strong>
              <AnimatedCounter value={skills.length} />
            </strong>

            <span>TECHNOLOGIES</span>
          </div>

          <div className="skills-stat">
            <Layers size={22} />

            <strong>
              <AnimatedCounter
                value={categories.length - 1}
              />
            </strong>

            <span>TECH DOMAINS</span>
          </div>

          <div className="skills-stat">
            <BrainCircuit size={22} />

            <strong>
              <AnimatedCounter value={2} />
            </strong>

            <span>FEATURED PROJECTS</span>
          </div>

          <div className="skills-stat">
            <Zap size={22} />

            <strong>∞</strong>

            <span>CURIOSITY</span>
          </div>

        </div>

        {/* HOLOGRAPHIC DASHBOARD */}

        <div className="skills-dashboard">

          <div
            className="dashboard-scanline"
            aria-hidden="true"
          />

          {/* DASHBOARD HEADER */}

          <div className="dashboard-header">

            <div className="dashboard-title">

              <Activity size={20} />

              <DecryptedText
                text="TECHNOLOGY MATRIX"
                speed={30}
              />

            </div>

            <div className="dashboard-status">

              <span className="status-dot" />

              SYSTEM ONLINE

            </div>

          </div>

          {/* CATEGORY FILTERS */}

          <div
            className="skills-filters"
            aria-label="Filter technologies"
          >

            {categories.map((category) => (
              <button
                key={category}
                type="button"

                aria-pressed={
                  activeCategory === category
                }

                className={`skill-filter ${
                  activeCategory === category
                    ? "active"
                    : ""
                }`}

                onClick={() =>
                  setActiveCategory(category)
                }
              >
                {category}
              </button>
            ))}

          </div>

          {/* TECHNOLOGY GRID */}

          <motion.div
            layout={!reducedMotion}
            className="skills-grid"
          >

            <AnimatePresence>

              {filteredSkills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <motion.div
                    layout={!reducedMotion}
                    key={skill.name}

                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, scale: 0.92 }
                    }

                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}

                    exit={{
                      opacity: 0,
                      scale: reducedMotion ? 1 : 0.92,
                    }}

                    transition={{
                      duration: reducedMotion ? 0 : 0.3,
                    }}
                  >

                    <GlassCard className="skill-card">

                      <div
                        className="skill-icon"
                        style={{
                          "--skill-color": skill.color,
                        }}
                      >
                        <Icon
                          size={32}
                          strokeWidth={1.5}
                        />
                      </div>

                      <div className="skill-category">
                        {skill.category}
                      </div>

                      <h3>{skill.name}</h3>

                      <p>{skill.description}</p>

                      <div className="skill-indicator">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>

                    </GlassCard>

                  </motion.div>
                );
              })}

            </AnimatePresence>

          </motion.div>

          {/* DASHBOARD FOOTER */}

          <div className="dashboard-footer">

            <span aria-live="polite">
              {filteredSkills.length} TECHNOLOGIES
              DISPLAYED
            </span>

            <span>
              CONTINUOUS LEARNING
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}