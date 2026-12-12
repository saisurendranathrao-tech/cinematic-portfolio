import { useState, useEffect } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUp,
  ArrowUpRight,
  GitBranch,
  Globe,
  Mail,
  Activity,
  Clock,
} from "lucide-react";

import MagneticButton from "./MagneticButton";

// PERSONAL INFORMATION

const NAME = "PAWAR SURENDRA";

const EMAIL = "saisurendranathrao@gmail.com";

const GITHUB = "https://github.com/saisurendranathrao-tech";

const LINKEDIN =
  "https://www.linkedin.com/in/sai-surendranathrao-828bb737b/";

// NAVIGATION LINKS

const navigation = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "MERA", id: "projects" },
  { name: "MERA NEXUS", id: "nexus" },
  { name: "Contact", id: "contact" },
];

// SOCIAL LINKS

const socials = [
  {
    name: "GitHub",
    url: GITHUB,
    icon: GitBranch,
  },
  {
    name: "LinkedIn",
    url: LINKEDIN,
    icon: Globe,
  },
  {
    name: "Email",
    url: `mailto:${EMAIL}`,
    icon: Mail,
  },
];

// LIVE CLOCK

function getCurrentTime() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function LiveClock() {
  const [time, setTime] = useState(getCurrentTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getCurrentTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="footer-clock">

      <Clock size={16} />

      <span>{time}</span>

      <small>IST / UTC+05:30</small>

    </div>
  );
}

export default function Footer() {
  const reducedMotion = useReducedMotion();

  const year = new Date().getFullYear();

  return (

    <footer className="cinematic-footer">

      {/* BACKGROUND DECORATIONS */}

      <div
        className="footer-grid"
        aria-hidden="true"
      />

      <div
        className="footer-glow"
        aria-hidden="true"
      />

      <div className="footer-container">

        {/* TOP STATUS BAR */}

        <div className="footer-top-bar">

          <div className="footer-system-status">

            <span className="footer-status-dot" />

            PORTFOLIO / ONLINE

          </div>

          <LiveClock />

        </div>

        {/* CINEMATIC CLOSING STATEMENT */}

        <motion.div
          className="footer-statement"

          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 30 }
          }

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{ once: true }}

          transition={{
            duration: reducedMotion ? 0 : 0.8,
          }}
        >

          <div className="footer-eyebrow">

            <span />

            THE JOURNEY CONTINUES

            <span />

          </div>

          <h2>
            THE FUTURE
            <br />

            <span className="animated-gradient-text">
              IS OURS TO BUILD.
            </span>
          </h2>

          <p>
            Curiosity drives innovation.
            Technology turns imagination into reality.
          </p>

          <MagneticButton
            href="#contact"
            className="magnetic-primary"
            strength={0.3}
          >

            LET'S CREATE TOGETHER

            <ArrowUpRight size={20} />

          </MagneticButton>

        </motion.div>

        {/* FOOTER INFORMATION */}

        <div className="footer-information">

          {/* BRAND INFORMATION */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-brand-logo"
            >
              &lt;/&gt; BEYOND<span>.</span>
            </a>

            <p>
              An independent developer exploring
              the intersection of intelligence,
              technology and creative engineering.
            </p>

            <div className="footer-brand-tags">

              <span>DESIGN</span>

              <span>ENGINEERING</span>

              <span>INNOVATION</span>

            </div>

          </div>

          {/* QUICK NAVIGATION */}

          <div className="footer-link-column">

            <h3>EXPLORE</h3>

            {navigation.map((item) => (

              <a
                key={item.id}
                href={`#${item.id}`}
              >

                {item.name}

                <ArrowUpRight size={13} />

              </a>

            ))}

          </div>

          {/* SOCIAL LINKS */}

          <div className="footer-link-column">

            <h3>CONNECT</h3>

            {socials.map((social) => {

              const Icon = social.icon;

              const external =
                !social.url.startsWith("mailto:");

              return (

                <a
                  key={social.name}
                  href={social.url}

                  target={
                    external ? "_blank" : undefined
                  }

                  rel={
                    external
                      ? "noopener noreferrer"
                      : undefined
                  }
                >

                  <Icon size={17} />

                  {social.name}

                  <ArrowUpRight size={13} />

                </a>

              );
            })}

          </div>

          {/* BACK TO TOP */}

          <div className="footer-return">

            <span>RETURN TO ORIGIN</span>

            <MagneticButton
              href="#home"
              className="footer-top-button"
              strength={0.25}
            >

              <ArrowUp size={26} />

              BACK TO TOP

            </MagneticButton>

          </div>

        </div>

        {/* OVERSIZED BRANDING */}

        <motion.div
          className="footer-watermark"
          aria-hidden="true"

          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 30 }
          }

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{ once: true }}

          transition={{
            duration: reducedMotion ? 0 : 1,
          }}
        >

          BEYOND.

        </motion.div>

        {/* COPYRIGHT BAR */}

        <div className="footer-bottom-bar">

          <span>
            © {year} {NAME}. All rights reserved.
          </span>

          <span className="footer-built-with">

            <Activity size={15} />

            DESIGNED WITH PURPOSE.
            BUILT WITH CURIOSITY.

          </span>

          <span className="footer-version">

            PORTFOLIO / V1.0

          </span>

        </div>

      </div>

    </footer>

  );
}