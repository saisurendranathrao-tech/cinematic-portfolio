import {
  Monitor,
  Smartphone,
  Cpu,
  Activity,
  Zap,
} from "lucide-react";

export default function DeviceMonitor({ device }) {
  const DeviceIcon = device.isMobile
    ? Smartphone
    : Monitor;

  const qualityColor = {
    high: "#00ffc8",
    medium: "#ffb800",
    low: "#00d9ff",
  };

  return (
    <aside className="device-monitor">

      <div className="device-monitor-header">

        <Activity size={15} />

        DEVICE DIAGNOSTICS

      </div>

      <div className="device-monitor-row">

        <DeviceIcon size={15} />

        <span>Device</span>

        <strong>
          {device.isMobile
            ? "Mobile"
            : device.isTablet
            ? "Tablet"
            : "Desktop"}
        </strong>

      </div>

      <div className="device-monitor-row">

        <Zap size={15} />

        <span>Quality</span>

        <strong
          style={{
            color: qualityColor[device.quality],
          }}
        >
          {device.quality.toUpperCase()}
        </strong>

      </div>

      <div className="device-monitor-row">

        <Cpu size={15} />

        <span>CPU Threads</span>

        <strong>
          {device.cpuCores ?? "Unknown"}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>RAM</span>

        <strong>
          {device.deviceMemory !== null
            ? `${device.deviceMemory} GB`
            : "Unknown"}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>Resolution</span>

        <strong>
          {device.width} × {device.height}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>Touch</span>

        <strong>
          {device.isTouch ? "YES" : "NO"}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>Target Particles</span>

        <strong>
          {device.settings.particles}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>Target Pixel Ratio</span>

        <strong>
          {device.settings.pixelRatio}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>Target Bloom</span>

        <strong>
          {device.settings.bloom
            ? "ON"
            : "OFF"}
        </strong>

      </div>

      <div className="device-monitor-row">

        <span>Target Light Rays</span>

        <strong>
          {device.settings.lightRays
            ? "ON"
            : "OFF"}
        </strong>

      </div>

    </aside>
  );
}