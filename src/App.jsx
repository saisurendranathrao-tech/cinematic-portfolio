import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Scene from "./components/Scene";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";

import "./App.css";

export default function App() {
  return (
    <>
      <SmoothScroll />

      <ScrollProgress />

      <Navbar />

      <Scene />

      <main id="story">
        <Hero />

        <section
          id="about"
          className="story-section align-right"
        >
          <div className="story-content">
            <span className="chapter-number">
              02 / THE CREATOR
            </span>

            <h2>
              Curiosity.
              <br />
              Creativity.
              <br />
              <span>Technology.</span>
            </h2>

            <p>
              Exploring the intersection of software,
              artificial intelligence and digital
              experiences.
            </p>
          </div>
        </section>

        <section
          id="skills"
          className="story-section align-left"
        >
          <div className="story-content">
            <span className="chapter-number">
              03 / CAPABILITIES
            </span>

            <h2>
              Ideas into
              <br />
              <span>Reality.</span>
            </h2>

            <p>
              Programming, intelligent systems,
              automation and creative development.
            </p>
          </div>
        </section>

        <section
          id="projects"
          className="story-section align-right"
        >
          <div className="story-content">
            <span className="chapter-number">
              04 / SELECTED WORK
            </span>

            <h2>
              Engineering
              <br />
              <span>Intelligence.</span>
            </h2>

            <p>
              Discover MERA, MERA Nexus and my
              journey of building intelligent
              digital systems.
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="story-section align-left"
        >
          <div className="story-content">
            <span className="chapter-number">
              05 / THE NEXT CHAPTER
            </span>

            <h2>
              Let's build
              <br />
              <span>Something.</span>
            </h2>

            <p>
              Great ideas begin with a conversation.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}