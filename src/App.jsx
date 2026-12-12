import { useEffect, lazy } from "react";
import WebGLBoundary from "./components/WebGLBoundary";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Scene from "./components/scene";
import SmoothScroll from "./components/smoothscroll";
import ScrollProgress from "./components/scrollprogress";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Footer from "./components/Footer";
import LazySection from "./components/LazySection.jsx";
import DeviceMonitor from "./components/DeviceMonitor";
import TypographyDivider from "./components/TypographyDivider";
import SectionTransition from "./components/SectionTransition";

import usePageVisibility from "./hooks/usePageVisibility";
import useDeviceCapabilities from "./hooks/useDeviceCapabilities";

import About from "./sections/About";
import Skills from "./sections/Skills";

import "./App.css";
import "./responsive.css";

// LAZY LOADED SECTIONS

const MERA = lazy(() => import("./sections/MERA"));
const Nexus = lazy(() => import("./sections/Nexus"));
const Contact = lazy(() => import("./sections/Contact"));

export default function App() {

  const device = useDeviceCapabilities();
  const isVisible = usePageVisibility();

  // DEVICE QUALITY MANAGEMENT

  useEffect(() => {

    const root = document.documentElement;

    root.dataset.quality = device.quality;

    root.classList.toggle(
      "device-touch",
      !device.supportsHover
    );

    return () => {
      delete root.dataset.quality;
      root.classList.remove("device-touch");
    };

  }, [device.quality, device.supportsHover]);

  // ANIMATION LIFECYCLE MANAGEMENT

  useEffect(() => {

    const root = document.documentElement;

    root.classList.toggle(
      "page-hidden",
      !isVisible
    );

    return () => {
      root.classList.remove("page-hidden");
    };

  }, [isVisible]);

  return (
    <>

      {/* GLOBAL COMPONENTS */}

      <Preloader />

      {device.settings.customCursor && (
        <CustomCursor />
      )}

      <SmoothScroll
        enabled={
          !device.isMobile &&
          !device.isTouch &&
          !device.reducedMotion &&
          device.quality !== "low"
        }
      />

      <ScrollProgress />

      <Navbar />

      {/* CINEMATIC 3D UNIVERSE */}

     <WebGLBoundary>
  <Scene
    quality={device.quality}
    settings={device.settings}
    reducedMotion={device.reducedMotion}
  />
</WebGLBoundary>

      {/* MAIN PORTFOLIO */}

      <main id="story">

        {/* HERO SECTION */}

        <Hero />

        {/* ABOUT SECTION */}

        <SectionTransition
          chapter="02"
          title="THE CREATOR"
          color="#00d9ff"
        >
          <About />
        </SectionTransition>

        {/* SKILLS SECTION */}

        <SectionTransition
          chapter="03"
          title="TECHNICAL INTELLIGENCE"
          color="#a855f7"
        >
          <Skills />
        </SectionTransition>

        {/* TYPOGRAPHY TRANSITION */}

        <TypographyDivider
          label="FROM IDEAS TO REALITY"
          firstLine="IMAGINE."
          secondLine="CREATE."
          marqueeText="INTELLIGENCE × AUTOMATION × INNOVATION"
          variant="blue"
        />

        {/* MERA PROJECT */}

        <SectionTransition
          chapter="04"
          title="ARTIFICIAL INTELLIGENCE"
          color="#00d9ff"
        >
          <LazySection
            label="INITIALIZING MERA AI"
            minHeight={850}
            rootMargin="800px"
          >
            <MERA />
          </LazySection>
        </SectionTransition>

        {/* MERA NEXUS PROJECT */}

        <SectionTransition
          chapter="05"
          title="CONNECTED INTELLIGENCE"
          color="#00ffc8"
        >
          <LazySection
            label="ESTABLISHING NEXUS CONNECTION"
            minHeight={1000}
            rootMargin="800px"
          >
            <Nexus />
          </LazySection>
        </SectionTransition>

        {/* TYPOGRAPHY TRANSITION */}

        <TypographyDivider
          label="THE FUTURE IS CONNECTED"
          firstLine="THINK."
          secondLine="BEYOND."
          marqueeText="BUILD × CONNECT × EVOLVE"
          variant="green"
        />

        {/* CONTACT SECTION */}

        <SectionTransition
          chapter="06"
          title="THE NEXT CHAPTER"
          color="#a855f7"
        >
          <LazySection
            label="INITIALIZING COMMUNICATION"
            minHeight={700}
            rootMargin="600px"
          >
            <Contact />
          </LazySection>
        </SectionTransition>

      </main>

      {/* CINEMATIC FOOTER */}

      <Footer />

      {/* DEVELOPMENT PERFORMANCE MONITOR */}

      {import.meta.env.DEV && (
        <DeviceMonitor device={device} />
      )}

    </>
  );
}