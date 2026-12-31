import { Color, ShaderMaterial, Vector3 } from "three";

const VERTEX = `
  varying vec3 vNormal;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT = `
  uniform vec3 tint;
  uniform vec3 light;
  varying vec3 vNormal;

  void main() {
    vec3 facing = normalize(vNormal);
    float edge = pow(1.0 - abs(facing.z), 3.0);
    float shine = pow(max(dot(facing, light), 0.0), 90.0);
    float alpha = 0.2 + edge * 0.55;

    gl_FragColor = vec4(mix(tint, vec3(1.0), shine), max(alpha, shine * 0.85));
    #include <colorspace_fragment>
  }
`;

/**
 * Looks like glass, but it's only a see-through colour with bright edges and a shine.
 * The real kind draws the whole page twice every frame, and that's really slow.
 */
export function createGlass(): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    uniforms: {
      tint: { value: new Color("#d3e0f2") },
      light: { value: new Vector3(-0.45, 0.5, 0.74).normalize() },
    },
  });
}
