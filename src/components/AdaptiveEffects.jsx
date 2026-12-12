import {

  EffectComposer,

  Bloom,

  Vignette,

  Noise,

} from "@react-three/postprocessing";

export default function AdaptiveEffects({

  settings,

  quality = "high",

}) {

  if (
    quality === "low" ||
    !settings?.bloom
  ) {

    return null;

  }

  // HIGH QUALITY

  if (quality === "high") {

    return (

      <EffectComposer multisampling={0}>

        <Bloom

          intensity={1.2}

          luminanceThreshold={0.25}

          luminanceSmoothing={0.9}

          mipmapBlur

        />

        <Vignette

          eskil={false}

          offset={0.25}

          darkness={0.65}

        />

        <Noise opacity={0.025} />

      </EffectComposer>

    );

  }

  // MEDIUM QUALITY

  return (

    <EffectComposer multisampling={0}>

      <Bloom

        intensity={0.65}

        luminanceThreshold={0.3}

        luminanceSmoothing={0.9}

        mipmapBlur

      />

      <Vignette

        eskil={false}

        offset={0.25}

        darkness={0.4}

      />

    </EffectComposer>

  );

}