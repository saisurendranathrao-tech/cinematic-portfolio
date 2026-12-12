import { Component } from "react";

export default class WebGLBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.warn(
      "3D rendering unavailable:",
      error,
      errorInfo
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="webgl-fallback"
          aria-hidden="true"
        >
          <div className="fallback-orb fallback-orb-blue" />
          <div className="fallback-orb fallback-orb-purple" />
          <div className="fallback-grid" />
        </div>
      );
    }

    return this.props.children;
  }
}