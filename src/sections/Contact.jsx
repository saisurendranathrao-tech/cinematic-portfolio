import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  Mail,
  Send,
  Copy,
  Check,
  GitBranch,
  Globe,
  ArrowUpRight,
  Radio,
} from "lucide-react";

import MagneticButton from "../components/MagneticButton";
import GlassCard from "../components/GlassCard";

// PERSONAL CONTACT DETAILS

const EMAIL = "saisurendranathrao@gmail.com";
const GITHUB = "https://github.com/saisurendranathrao-tech";
const LINKEDIN = "https://www.linkedin.com/in/sai-surendranathrao-828bb737b/";

export default function Contact() {

  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // HANDLE FORM INPUT

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedback("");
  }

  // COPY EMAIL

  async function copyEmail() {

    try {

      await navigator.clipboard.writeText(EMAIL);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {

      setFeedback(
        "Unable to copy automatically. Please copy the email manually."
      );

    }
  }

  // CONTACT FORM SUBMISSION

  function handleSubmit(event) {

    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject.trim()
    );

    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\n` +
      `Email: ${form.email.trim()}\n\n` +
      `${form.message.trim()}`
    );

    setFeedback(
      "Opening your email application. Send the message there to complete the transmission."
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;

  }

  return (

    <section
      id="contact"
      className="contact-section"
    >

      {/* BACKGROUND DECORATIONS */}

      <div className="contact-background-grid" />

      <div className="contact-background-glow" />

      <div className="contact-container">

        {/* SECTION HEADER */}

        <motion.div
          className="contact-heading"

          initial={{
            opacity: 0,
            y: 30,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{ once: true }}

          transition={{ duration: 0.8 }}
        >

          <div className="contact-label">

            <span />

            ESTABLISH CONNECTION

          </div>

          <h2>
            LET'S BUILD
            <br />

            <span className="animated-gradient-text">
              SOMETHING.
            </span>

          </h2>

          <p>
            Great ideas begin with a conversation.
            Have a project, an opportunity or an idea?
            Let's turn it into reality.
          </p>

        </motion.div>

        {/* COMMUNICATION DASHBOARD */}

        <div className="contact-dashboard">

          {/* LEFT PANEL */}

          <div className="contact-information">

            {/* AVAILABILITY CARD */}

            <GlassCard
              index={0}
              accent="#00ffc8"
              className="contact-availability-card"
            >

              <div className="contact-card-header">

                <Radio size={20} />

                COMMUNICATION STATUS

              </div>

              <div className="contact-availability">

                <span className="contact-online-dot" />

                OPEN TO OPPORTUNITIES

              </div>

              <p>
                Interested in innovative projects,
                collaborations and new challenges.
              </p>

              <div className="contact-signal">

                {Array.from(
                  { length: 20 },
                  (_, index) => (

                    <span
                      key={index}

                      style={{
                        animationDelay:
                          `${index * 0.08}s`,
                      }}
                    />

                  )
                )}

              </div>

            </GlassCard>

            {/* EMAIL CARD */}

            <GlassCard
              index={1}
              accent="#00d9ff"
              className="contact-email-card"
            >

              <div className="contact-card-header">

                <Mail size={20} />

                DIRECT TRANSMISSION

              </div>

              <a
                href={`mailto:${EMAIL}`}
                className="contact-email-address"
              >
                {EMAIL}
              </a>

              <button
                type="button"
                className="contact-copy-button"
                onClick={copyEmail}
              >

                {copied
                  ? <Check size={16} />
                  : <Copy size={16} />}

                {copied
                  ? "EMAIL COPIED"
                  : "COPY EMAIL"}

              </button>

            </GlassCard>

            {/* SOCIAL LINKS */}

            <GlassCard
              index={2}
              accent="#a855f7"
              className="contact-social-card"
            >

              <div className="contact-card-header">

                <Globe size={20} />

                DIGITAL NETWORK

              </div>

              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
              >

                <GitBranch size={22} />

                <span>
                  <strong>GitHub</strong>
                  <small>Explore my repositories</small>
                </span>

                <ArrowUpRight size={18} />

              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
              >

                <Globe size={22} />

                <span>
                  <strong>LinkedIn</strong>
                  <small>Professional network</small>
                </span>

                <ArrowUpRight size={18} />

              </a>

            </GlassCard>

          </div>

          {/* RIGHT PANEL — CONTACT FORM */}

          <GlassCard
            index={3}
            accent="#00d9ff"
            className="contact-form-card"
          >

            <div className="contact-form-header">

              <div className="contact-form-icon">

                <Send size={25} />

              </div>

              <div>

                <h3>INITIATE TRANSMISSION</h3>

                <p>
                  Send a message directly to my inbox.
                </p>

              </div>

            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-form-row">

                <div className="contact-field">

                  <label htmlFor="contact-name">
                    YOUR NAME
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />

                </div>

                <div className="contact-field">

                  <label htmlFor="contact-email">
                    EMAIL ADDRESS
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <div className="contact-field">

                <label htmlFor="contact-subject">
                  SUBJECT
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={form.subject}
                  onChange={handleChange}
                  maxLength={150}
                  required
                />

              </div>

              <div className="contact-field">

                <label htmlFor="contact-message">
                  YOUR MESSAGE
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your idea..."
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  maxLength={2000}
                  required
                />

                <span className="contact-character-count">

                  {form.message.length} / 2000

                </span>

              </div>

              <MagneticButton
                type="submit"
                className="magnetic-primary"
                strength={0.15}
              >

                <Send size={18} />

                SEND TRANSMISSION

              </MagneticButton>

              <AnimatePresence>

                {feedback && (

                  <motion.div
                    className="contact-feedback"
                    role="status"

                    initial={{
                      opacity: 0,
                      y: 10,
                    }}

                    animate={{
                      opacity: 1,
                      y: 0,
                    }}

                    exit={{
                      opacity: 0,
                    }}
                  >

                    {feedback}

                  </motion.div>

                )}

              </AnimatePresence>

              <p className="contact-form-note">

                This form opens your default email
                application to complete message delivery.

              </p>

            </form>

          </GlassCard>

        </div>

        {/* BOTTOM STATUS BAR */}

        <div className="contact-bottom-status">

          <span>
            <span className="contact-online-dot" />
            COMMUNICATION CHANNEL OPEN
          </span>

          <span>
            READY TO CREATE THE FUTURE
          </span>

        </div>

      </div>

    </section>

  );
}