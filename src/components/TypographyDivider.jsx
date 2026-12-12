import KineticText from "./KineticText";
import CinematicMarquee from "./CinematicMarquee";

export default function TypographyDivider({
  label = "CREATIVE ENGINEERING",
  firstLine = "IMAGINE.",
  secondLine = "CREATE.",
  marqueeText = "BEYOND THE ORDINARY",
  variant = "blue",
}) {
  return (
    <div
      className={`typography-divider typography-${variant}`}
    >
      {/* SECTION LABEL */}

      <div className="typography-label">

        <span />

        {label}

        <span />

      </div>

      {/* KINETIC TYPOGRAPHY */}

      <KineticText
        text={firstLine}
        direction={1}
        distance={150}
      />

      <KineticText
        text={secondLine}
        direction={-1}
        distance={150}
        outline={true}
      />

      {/* ANIMATED MARQUEE */}

      <CinematicMarquee
        text={marqueeText}
        duration={35}
      />

    </div>
  );
}
