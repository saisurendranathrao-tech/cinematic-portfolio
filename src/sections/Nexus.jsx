import { useState, useEffect, useRef } from "react";
import MagneticButton from "../components/MagneticButton";
import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Monitor,
  Smartphone,
  Laptop,
  Wifi,
  Network,
  Cpu,
  Shield,
  Activity,
  Terminal,
  Power,
  Globe,
  Zap,
  ArrowUpRight,
  GitBranch,
} from "lucide-react";

import GlassCard from "../components/GlassCard";
import DecryptedText from "../components/DecryptedText";
import RevealText from "../components/RevealText";

// SIMULATED NETWORK DEVICES

const initialDevices = [
  {
    id: "desktop",
    name: "Primary Desktop",
    type: "HOST SYSTEM",
    icon: Monitor,
    online: true,
    x: 50,
    y: 15,
  },
  {
    id: "mobile",
    name: "Smartphone",
    type: "REMOTE CLIENT",
    icon: Smartphone,
    online: true,
    x: 15,
    y: 50,
  },
  {
    id: "laptop",
    name: "Laptop",
    type: "NETWORK CLIENT",
    icon: Laptop,
    online: true,
    x: 85,
    y: 50,
  },
  {
    id: "network",
    name: "Network Gateway",
    type: "CONNECTIVITY",
    icon: Wifi,
    online: true,
    x: 50,
    y: 85,
  },
];

// PROJECT CAPABILITIES

const capabilities = [
  {
    icon: Network,
    title: "Connected Ecosystem",
    description:
      "A centralized interface for interacting with connected systems.",
  },
  {
    icon: Globe,
    title: "Remote Accessibility",
    description:
      "Access the assistant interface beyond the primary desktop.",
  },
  {
    icon: Cpu,
    title: "Centralized Automation",
    description:
      "Coordinate supported commands through a central assistant.",
  },
  {
    icon: Shield,
    title: "Controlled Access",
    description:
      "An architecture designed around authorized device access.",
  },
];

export default function Nexus() {
  const reducedMotion = useReducedMotion();

  const [devices, setDevices] =
    useState(initialDevices);

  const [selectedDevice, setSelectedDevice] =
    useState("desktop");

  const [transmitting, setTransmitting] =
    useState(null);

  const [logs, setLogs] = useState([
    "NEXUS demonstration initialized.",
    "Virtual network established.",
    "4 simulated devices available.",
  ]);

  const logRef = useRef(null);
  const timerRef = useRef(null);

  const selected = devices.find(
    (device) => device.id === selectedDevice
  );

  const onlineCount = devices.filter(
    (device) => device.online
  ).length;

  // CLEANUP

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  // AUTOMATIC TERMINAL SCROLLING

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop =
        logRef.current.scrollHeight;
    }
  }, [logs]);

  // ADD SYSTEM LOG

  function addLog(message) {
    const time = new Date().toLocaleTimeString();

    setLogs((previous) =>
      [...previous, `[${time}] ${message}`].slice(-50)
    );
  }

  // SELECT DEVICE

  function selectDevice(id) {
    setSelectedDevice(id);

    const device = devices.find(
      (item) => item.id === id
    );

    addLog(`${device.name} selected.`);
  }

  // TOGGLE SIMULATED CONNECTION

  function toggleDevice() {
    if (transmitting) return;

    const nextStatus = !selected.online;

    setDevices((previous) =>
      previous.map((device) =>
        device.id === selectedDevice
          ? { ...device, online: nextStatus }
          : device
      )
    );

    addLog(
      `${selected.name}: ${
        nextStatus ? "connected" : "disconnected"
      } (simulation).`
    );
  }

  // SIMULATED REMOTE COMMAND

  function executeCommand(command) {
    if (transmitting) return;

    if (!selected.online) {
      addLog("Command failed: device is offline.");
      return;
    }

    const target = selected;

    setTransmitting(target.id);

    addLog(
      `Sending "${command}" to ${target.name}...`
    );

    timerRef.current = setTimeout(() => {
      addLog(
        `${target.name}: "${command}" acknowledged (simulation).`
      );

      setTransmitting(null);
    }, 1200);
  }

  // RESET NETWORK

  function resetNetwork() {
    clearTimeout(timerRef.current);

    setDevices(initialDevices);
    setSelectedDevice("desktop");
    setTransmitting(null);

    setLogs([
      "Virtual network reset.",
      "All simulated devices connected.",
    ]);
  }

  return (
    <section id="nexus" className="nexus-section">

      <div className="nexus-container">

        {/* INTRODUCTION */}

        <div className="about-label">

          <span className="about-label-line" />

          <DecryptedText
            text="PROJECT 02 / CONNECTED INTELLIGENCE"
            speed={30}
          />

        </div>

        <div className="nexus-badge">
          <span className="status-dot" />
          NEXT GENERATION ASSISTANT
        </div>

        <h2 className="nexus-heading">

          <RevealText text="MERA" />

          <br />

          <span className="nexus-gradient">
            NEXUS.
          </span>

        </h2>

        <h3 className="nexus-subheading">
          One Intelligence.
          <br />
          <span>Multiple Devices.</span>
        </h3>

        <p className="nexus-description">
          An evolution of MERA, designed to extend
          personal assistant capabilities beyond a
          single computer through connected systems,
          remote accessibility and centralized
          interaction.
        </p>

        {/* TECHNOLOGY TAGS */}

        <div className="nexus-tags">
          <span>PYTHON</span>
          <span>NETWORKING</span>
          <span>WEB INTERFACE</span>
          <span>REMOTE ACCESS</span>
          <span>TAILSCALE</span>
        </div>

        {/* NETWORK STATISTICS */}

        <div className="nexus-stats">

          <div>
            <Network size={24} />
            <strong>{devices.length}</strong>
            <span>VIRTUAL DEVICES</span>
          </div>

          <div>
            <Activity size={24} />
            <strong>{onlineCount}</strong>
            <span>CONNECTED</span>
          </div>

          <div>
            <Cpu size={24} />
            <strong>01</strong>
            <span>CENTRAL CORE</span>
          </div>

          <div>
            <Zap size={24} />
            <strong>
              {transmitting ? "BUSY" : "READY"}
            </strong>
            <span>SYSTEM STATUS</span>
          </div>

        </div>

        {/* MAIN CONTROL CENTER */}

        <div className="nexus-dashboard">

          <div className="nexus-dashboard-header">

            <div>
              <Network size={20} />
              NEXUS CONTROL CENTER
            </div>

            <span>
              <span className="status-dot" />
              SIMULATION ONLINE
            </span>

          </div>

          <div className="nexus-dashboard-grid">

            {/* INTERACTIVE NETWORK MAP */}

            <div className="nexus-network-map">

              <div className="nexus-map-label">
                LIVE VIRTUAL TOPOLOGY
              </div>

              <svg
                className="nexus-connections"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >

                {devices.map((device) => (
                  <g key={device.id}>

                    <line
                      x1="50"
                      y1="50"
                      x2={device.x}
                      y2={device.y}
                      stroke={
                        device.online
                          ? "#00ffc8"
                          : "#39434c"
                      }
                      strokeWidth="0.35"
                      strokeDasharray="2 1"
                      opacity="0.65"
                    />

                    {transmitting === device.id &&
                      !reducedMotion && (
                        <circle
                          r="1"
                          fill="#ffffff"
                        >
                          <animate
                            attributeName="cx"
                            from="50"
                            to={device.x}
                            dur="0.6s"
                            repeatCount="indefinite"
                          />

                          <animate
                            attributeName="cy"
                            from="50"
                            to={device.y}
                            dur="0.6s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}

                  </g>
                ))}

              </svg>

              {/* CENTRAL NEXUS CORE */}

              <div
                className={`nexus-core ${
                  transmitting ? "transmitting" : ""
                }`}
              >

                <div className="nexus-core-ring" />

                <div className="nexus-core-ring ring-two" />

                <div className="nexus-core-center">
                  <Cpu size={35} />
                </div>

                <span>NEXUS</span>

              </div>

              {/* NETWORK DEVICES */}

              {devices.map((device) => {
                const Icon = device.icon;

                return (
                  <button
                    key={device.id}
                    type="button"

                    className={`nexus-device ${
                      device.online
                        ? "online"
                        : "offline"
                    } ${
                      selectedDevice === device.id
                        ? "selected"
                        : ""
                    }`}

                    style={{
                      left: `${device.x}%`,
                      top: `${device.y}%`,
                    }}

                    aria-pressed={
                      selectedDevice === device.id
                    }

                    onClick={() =>
                      selectDevice(device.id)
                    }
                  >

                    <div className="nexus-device-icon">
                      <Icon size={27} />

                      <span className="device-status-dot" />
                    </div>

                    <span className="nexus-device-name">
                      {device.name}
                    </span>

                  </button>
                );
              })}

            </div>

            {/* DEVICE CONTROL PANEL */}

            <div className="nexus-control-panel">

              <div className="nexus-panel-label">
                DEVICE MANAGEMENT
              </div>

              <h3>{selected.name}</h3>

              <p>{selected.type}</p>

              <div className="nexus-device-information">

                <div>
                  <span>Connection</span>

                  <strong
                    style={{
                      color: selected.online
                        ? "#00ffc8"
                        : "#ff6577",
                    }}
                  >
                    {selected.online
                      ? "ONLINE"
                      : "OFFLINE"}
                  </strong>
                </div>

                <div>
                  <span>Access mode</span>
                  <strong>DEMO</strong>
                </div>

                <div>
                  <span>Network</span>
                  <strong>VIRTUAL</strong>
                </div>

              </div>

              <button
                type="button"
                className="nexus-power-button"
                onClick={toggleDevice}
                disabled={Boolean(transmitting)}
              >
                <Power size={18} />

                {selected.online
                  ? "DISCONNECT DEVICE"
                  : "CONNECT DEVICE"}

              </button>

              <div className="nexus-panel-label">
                REMOTE COMMANDS
              </div>

              <div className="nexus-command-grid">

                {[
                  "System Status",
                  "Ping Device",
                  "Refresh",
                  "Run Diagnostics",
                ].map((command) => (
                  <button
                    key={command}
                    type="button"
                    disabled={Boolean(transmitting)}
                    onClick={() =>
                      executeCommand(command)
                    }
                  >
                    <Terminal size={15} />
                    {command}
                  </button>
                ))}

              </div>

            </div>

          </div>

          {/* SYSTEM ACTIVITY TERMINAL */}

          <div className="nexus-terminal">

            <div className="nexus-terminal-header">

              <div>
                <Terminal size={17} />
                SYSTEM ACTIVITY
              </div>

              <button
                type="button"
                onClick={resetNetwork}
              >
                RESET NETWORK
              </button>

            </div>

            <div
              ref={logRef}
              className="nexus-terminal-output"
              role="log"
              aria-live="polite"
            >

              {logs.map((log, index) => (
                <p key={index}>
                  <span>&gt; </span>
                  {log}
                </p>
              ))}

            </div>

          </div>

          <p className="nexus-demo-notice">
            Interactive network simulation.
            No real devices are scanned, connected
            or controlled by this demonstration.
          </p>

        </div>

        {/* CORE CAPABILITIES */}

        <div className="nexus-capabilities">

          <div className="about-label">
            <span className="about-label-line" />
            BEYOND A SINGLE DEVICE
          </div>

          <div className="nexus-feature-grid">

            {capabilities.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <GlassCard
                  key={feature.title}
                  className="nexus-feature-card"
                  index={index}
                >

                  <div className="nexus-feature-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </GlassCard>
              );
            })}

          </div>

        </div>

        {/* SYSTEM ARCHITECTURE */}

        <div className="nexus-architecture">

          <div className="about-label">
            <span className="about-label-line" />
            CONCEPTUAL SYSTEM ARCHITECTURE
          </div>

          <div className="nexus-architecture-flow">

            {[
              {
                icon: Smartphone,
                title: "Client Device",
              },
              {
                icon: Shield,
                title: "Private Network",
              },
              {
                icon: Globe,
                title: "Web Interface",
              },
              {
                icon: Cpu,
                title: "MERA Core",
              },
              {
                icon: Monitor,
                title: "Host System",
              },
            ].map((node, index) => {
              const Icon = node.icon;

              return (
                <motion.div
                  key={node.title}
                  className="nexus-architecture-node"

                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }

                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}

                  viewport={{ once: true }}

                  transition={{
                    delay: reducedMotion
                      ? 0
                      : index * 0.12,
                  }}
                >

                  <Icon size={30} />

                  <strong>{node.title}</strong>

                </motion.div>
              );
            })}

          </div>

        </div>

        {/* PROJECT LINK */}

<MagneticButton
  href="https://github.com/saisurendranathrao-tech/MERA-NEXUS.git"
  target="_blank"
  className="magnetic-nexus"
  strength={0.35}
>
  <GitBranch size={20} />
  VIEW SOURCE CODE
  <ArrowUpRight size={18} />
</MagneticButton>

      </div>
    </section>
  );
}