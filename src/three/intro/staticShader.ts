/**
 * Analog interference for the CRT screen (docs/INTRO_STORYBOARD.md §3).
 * Greyscale static, horizontal line displacement, a rolling bar, subtle
 * RGB fringing at the edges, scanlines, vignette and a power-on collapse.
 */

export const staticVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const staticFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPower;     // 0 = off, 1 = fully on (power-on collapse in between)
  uniform float uIntensity; // overall static brightness
  uniform vec2 uResolution; // virtual pixel grid of the tube

  // Hash without sine (Dave Hoskins): no visible tiling at this grid size.
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noiseAt(vec2 uv, float frame) {
    vec2 cell = floor(uv * uResolution);
    return hash(cell + vec2(mod(frame * 113.0, 4096.0), mod(frame * 271.0, 4096.0)));
  }

  void main() {
    vec2 uv = vUv;
    float frame = floor(uTime * 24.0);

    // Horizontal tearing: random line offsets that change a few times per second.
    float line = floor(uv.y * uResolution.y);
    float tear = (hash(vec2(line, floor(uTime * 6.0))) - 0.5) * 0.04;
    tear *= step(0.92, hash(vec2(floor(uTime * 3.0), line * 0.1)));
    uv.x += tear;

    // Rolling bar travelling upwards.
    float roll = fract(uv.y + uTime * 0.12);
    float bar = smoothstep(0.0, 0.08, roll) * (1.0 - smoothstep(0.08, 0.22, roll));

    // RGB fringing, stronger near the edges.
    float edge = length(uv - 0.5);
    float shift = 0.0025 + edge * 0.004;
    float r = noiseAt(uv + vec2(shift, 0.0), frame);
    float g = noiseAt(uv, frame);
    float b = noiseAt(uv - vec2(shift, 0.0), frame);
    vec3 color = mix(vec3(g), vec3(r, g, b), 0.18);

    // Brightness variations and flicker.
    float flicker = 0.85 + 0.15 * hash(vec2(frame, 3.7));
    color *= flicker * uIntensity;
    color += bar * 0.12;

    // Scanlines and tube vignette.
    color *= 0.82 + 0.18 * sin(vUv.y * uResolution.y * 3.14159);
    float vignette = smoothstep(0.75, 0.25, edge);
    color *= vignette;

    // Power-on: the picture opens from a bright horizontal line.
    float open = clamp(uPower * 1.6, 0.0, 1.0);
    float band = 1.0 - smoothstep(open * 0.5, open * 0.5 + 0.02, abs(vUv.y - 0.5));
    float flash = smoothstep(0.0, 0.15, uPower) * (1.0 - smoothstep(0.15, 0.6, uPower));
    color = color * band + flash * band * 0.8;

    gl_FragColor = vec4(color * step(0.001, uPower), 1.0);
  }
`
