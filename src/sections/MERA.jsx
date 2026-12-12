import { useState, useEffect, useRef } from "react";
import MagneticButton from "../components/MagneticButton";
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Mic,
  Terminal,
  BrainCircuit,
  Cpu,
  Volume2,
  Globe,
  Zap,
  Send,
  GitBranch,
  ArrowUpRight,
  Activity,
  Monitor,
  Command,
} from "lucide-react";

import GlassCard from "../components/GlassCard";
import DecryptedText from "../components/DecryptedText";
import RevealText from "../components/RevealText";

// PROJECT FEATURES

const features = [
  {
    icon: Mic,
    title: "Voice Recognition",
    description:
      "Interact with the assistant using natural voice commands.",
  },
  {
    icon: BrainCircuit,
    title: "Command Processing",
    description:
      "Interpret user instructions and identify the requested action.",
  },
  {
    icon: Monitor,
    title: "Desktop Automation",
    description:
      "Perform supported computer operations through voice commands.",
  },
  {
    icon: Volume2,
    title: "Voice Response",
    description:
      "Deliver spoken feedback for a natural assistant experience.",
  },
];

// SUGGESTED DEMO COMMANDS

const suggestions = [
  "Hello MERA",
  "What can you do?",
  "Open Google",
  "System status",
  "What is the time?",
];

// SIMULATED AI RESPONSE ENGINE

function getResponse(command) {
  const input = command.toLowerCase().trim();

  if (input === "hello mera" || input === "hello") {
    return "Hello! I am MERA, your personal voice assistant. How may I assist you today?";
  }

  if (
    input.includes("what can you do") ||
    input.includes("help")
  ) {
    return "I am designed to support voice interaction, desktop automation, command execution and spoken responses.";
  }

  if (input.includes("open google")) {
    return "Simulation: Google launch command recognized. The real desktop assistant would execute this action.";
  }

  if (input.includes("time")) {
    return `The current time is ${new Date().toLocaleTimeString()}.`;
  }

  if (input.includes("system status")) {
    return "Portfolio demonstration online. Command processor active. Interface operational. Desktop connection not enabled.";
  }

  if (
    input.includes("yourself") ||
    input.includes("who are you")
  ) {
    return "I am MERA, a Python-based personal voice assistant designed to make computer interaction more intuitive.";
  }

  if (input.includes("thank")) {
    return "You're welcome. Always ready to assist.";
  }

  return "Command received. This is a limited portfolio simulation. Try one of the suggested commands.";
}

// ANIMATED VOICE WAVEFORM

function VoiceWaveform({ active }) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`mera-waveform ${active ? "active" : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: 32 }, (_, index) => (
        <motion.span
          key={index}
          animate={
            active && !reducedMotion
              ? {
                  scaleY: [0.2, 1, 0.35, 0.8, 0.2],
                }
              : {
                  scaleY: 0.12,
                }
          }
          transition={{
            duration: 0.6 + (index % 5) * 0.12,
            repeat:
              active && !reducedMotion
                ? Infinity
                : 0,
            delay: index * 0.025,
          }}
        />
      ))}
    </div>
  );
}

// MAIN MERA SECTION

export default function MERA() {
  const [command, setCommand] = useState("");
  const [processing, setProcessing] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const [messages, setMessages] = useState([
    {
      type: "system",
      text: "MERA demonstration initialized.",
    },
    {
      type: "assistant",
      text: "Hello. I am MERA. Enter a command to begin.",
    },
  ]);

  const terminalRef = useRef(null);
  const responseTimer = useRef(null);
  const waveformTimer = useRef(null);
  const busy = useRef(false);

  // CLEAN UP TIMERS

  useEffect(() => {
    return () => {
      clearTimeout(responseTimer.current);
      clearTimeout(waveformTimer.current);
    };
  }, []);

  // KEEP TERMINAL SCROLLED TO LATEST MESSAGE

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop =
        terminalRef.current.scrollHeight;
    }
  }, [messages, processing]);

  // EXECUTE SIMULATED COMMAND

  function executeCommand(value) {
    const text = value.trim();

    if (!text || busy.current) return;

    busy.current = true;

    setMessages((previous) => [
      ...previous,
      {
        type: "user",
        text,
      },
    ]);

    setCommand("");
    setProcessing(true);
    setSpeaking(false);

    clearTimeout(waveformTimer.current);

    responseTimer.current = setTimeout(() => {
      const response = getResponse(text);

      setMessages((previous) => [
        ...previous,
        {
          type: "assistant",
          text: response,
        },
      ]);

      setProcessing(false);
      setSpeaking(true);

      waveformTimer.current = setTimeout(() => {
        setSpeaking(false);
        busy.current = false;
      }, 2200);
    }, 900);
  }

  function handleSubmit(event) {
    event.preventDefault();
    executeCommand(command);
  }

  function clearTerminal() {
    clearTimeout(responseTimer.current);
    clearTimeout(waveformTimer.current);

    busy.current = false;

    setProcessing(false);
    setSpeaking(false);

    setMessages([
      {
        type: "system",
        text: "Terminal cleared. Ready for commands.",
      },
    ]);
  }

  return (
    <section
      id="projects"
      className="mera-section"
    >
      <div className="mera-container">

        {/* PROJECT LABEL */}

        <div className="about-label">

          <span className="about-label-line" />

          <DecryptedText
            text="04 / SELECTED WORK"
            speed={35}
          />

        </div>

        {/* PROJECT INTRODUCTION */}

        <div className="mera-introduction">

          <div className="mera-project-tag">
            <span className="status-dot" />
            PROJECT 01 — AI ASSISTANT
          </div>

          <h2 className="mera-heading">
            <RevealText
              text="MERA"
              stagger={0.12}
            />
            <span>.</span>
          </h2>

          <h3 className="mera-subheading">
            Beyond Commands.
            <br />

            <span className="about-gradient">
              Towards Intelligence.
            </span>
          </h3>

          <p className="mera-description">
            A personal voice assistant designed to
            bridge the gap between human interaction
            and computer automation through natural
            commands and intelligent responses.
          </p>

          <div className="mera-tech-stack">

            <span>PYTHON</span>
            <span>VOICE RECOGNITION</span>
            <span>AUTOMATION</span>
            <span>TEXT TO SPEECH</span>

          </div>

        </div>

        {/* INTERACTIVE AI DASHBOARD */}

        <div className="mera-interface">

          {/* INTERFACE HEADER */}

          <div className="mera-interface-header">

            <div className="mera-interface-title">
              <Activity size={20} />
              MERA INTERFACE
            </div>

            <div className="mera-online">
              <span className="status-dot" />
              DEMO ONLINE
            </div>

          </div>

          {/* AI ORB AND TERMINAL */}

          <div className="mera-interface-grid">

            {/* AI VISUALIZATION */}

            <div className="mera-visualization">

              <div
                className={`mera-orb ${
                  processing
                    ? "processing"
                    : speaking
                    ? "speaking"
                    : ""
                }`}
                aria-hidden="true"
              >

                <div className="mera-orbit orbit-one" />
                <div className="mera-orbit orbit-two" />
                <div className="mera-orbit orbit-three" />

                <div className="mera-orb-halo" />

                <div className="mera-orb-core">
                  <BrainCircuit size={48} />
                </div>

              </div>

              <div
                className="mera-ai-status"
                role="status"
              >
                {processing
                  ? "PROCESSING COMMAND"
                  : speaking
                  ? "RESPONSE GENERATED"
                  : "AWAITING COMMAND"}
              </div>

              <VoiceWaveform
                active={processing || speaking}
              />

              <div className="mera-system-id">
                MERA // PERSONAL ASSISTANT
              </div>

            </div>

            {/* COMMAND TERMINAL */}

            <div className="mera-terminal">

              <div className="mera-terminal-header">

                <div>
                  <Terminal size={17} />
                  COMMAND TERMINAL
                </div>

                <button
                  type="button"
                  onClick={clearTerminal}
                >
                  CLEAR
                </button>

              </div>

              <div
                ref={terminalRef}
                className="mera-terminal-output"
                role="log"
                aria-live="polite"
              >

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`terminal-message ${message.type}`}
                  >

                    <span className="terminal-prefix">

                      {message.type === "user"
                        ? "YOU >"
                        : message.type === "system"
                        ? "SYS >"
                        : "MERA >"}

                    </span>

                    <p>{message.text}</p>

                  </div>
                ))}

                {processing && (
                  <div className="terminal-processing">
                    MERA is processing...
                  </div>
                )}

              </div>

              {/* COMMAND INPUT */}

              <form
                className="mera-command-form"
                onSubmit={handleSubmit}
              >

                <span className="command-symbol">
                  &gt;
                </span>

                <input
                  type="text"
                  value={command}
                  maxLength={200}
                  aria-label="Enter MERA command"
                  placeholder="Enter a command..."
                  onChange={(event) =>
                    setCommand(event.target.value)
                  }
                />

                <button
                  type="submit"
                  aria-label="Send command"
                  disabled={
                    processing ||
                    speaking ||
                    !command.trim()
                  }
                >
                  <Send size={18} />
                </button>

              </form>

            </div>

          </div>

          {/* QUICK COMMANDS */}

          <div className="mera-suggestions">

            <div className="suggestion-label">
              <Command size={15} />
              TRY A COMMAND
            </div>

            <div className="suggestion-buttons">

              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={processing || speaking}
                  onClick={() =>
                    executeCommand(suggestion)
                  }
                >
                  {suggestion}
                </button>
              ))}

            </div>

          </div>

          <p className="mera-demo-notice">
            Interactive portfolio simulation.
            No connection to the desktop assistant.
          </p>

        </div>

        {/* PROJECT FEATURES */}

        <div className="mera-feature-section">

          <div className="about-label">
            <span className="about-label-line" />
            CORE CAPABILITIES
          </div>

          <div className="mera-feature-grid">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <GlassCard
                  key={feature.title}
                  className="mera-feature-card"
                  index={index}
                >

                  <div className="about-card-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </GlassCard>
              );
            })}

          </div>

        </div>

        {/* SYSTEM ARCHITECTURE */}

        <div className="mera-architecture">

          <div className="about-label">
            <span className="about-label-line" />
            CONCEPTUAL SYSTEM ARCHITECTURE
          </div>

          <div className="architecture-flow">

            <div className="architecture-node">
              <Mic size={30} />
              <strong>Voice Input</strong>
              <span>USER COMMAND</span>
            </div>

            <div className="architecture-arrow">
              →
            </div>

            <div className="architecture-node">
              <BrainCircuit size={30} />
              <strong>Processing</strong>
              <span>COMMAND LOGIC</span>
            </div>

            <div className="architecture-arrow">
              →
            </div>

            <div className="architecture-node">
              <Cpu size={30} />
              <strong>Execution</strong>
              <span>DESKTOP ACTION</span>
            </div>

            <div className="architecture-arrow">
              →
            </div>

            <div className="architecture-node">
              <Volume2 size={30} />
              <strong>Response</strong>
              <span>VOICE OUTPUT</span>
            </div>

          </div>

        </div>

        {/* PROJECT LINKS */}

        <div className="mera-project-links">

          <MagneticButton
  href="https://github.com/saisurendranathrao-tech/voice-assistant-.git"
  target="_blank"
  className="magnetic-secondary"
  strength={0.35}
>
  <GitBranch size={20} />

  VIEW SOURCE CODE

  <ArrowUpRight size={18} />
</MagneticButton>

        </div>

      </div>
    </section>
  );
}