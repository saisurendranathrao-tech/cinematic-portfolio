import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

export default function ResourceMonitor() {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    if (!import.meta.env.DEV) return;

    const monitor = setInterval(() => {
      if (document.hidden) return;

      console.table({
        Geometries: gl.info.memory.geometries,
        Textures: gl.info.memory.textures,
        DrawCalls: gl.info.render.calls,
        Triangles: gl.info.render.triangles,
        Points: gl.info.render.points,
        Lines: gl.info.render.lines,
        ShaderPrograms: gl.info.programs?.length ?? 0,
      });
    }, 10000);

    return () => {
      clearInterval(monitor);
    };
  }, [gl]);

  return null;
}