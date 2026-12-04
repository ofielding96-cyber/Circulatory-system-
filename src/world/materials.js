import * as THREE from 'three';

// Uniforms shared by every vessel / chamber wall so one update per frame drives
// the heartbeat everywhere.
export const beatUniforms = {
  uA: { value: 0 }, uV: { value: 0 }, uP: { value: 0 }, uAmp: { value: 1 },
  uTime: { value: 0 },
  uM: { value: 0 } // skeletal-muscle squeeze on limb veins (0..1)
};
export const MAX_HOLES = 12;

/**
 * Wall material: MeshStandardMaterial patched so that
 *  - vertices move with the cardiac cycle (aCenter / aBeat attributes)
 *  - a "wet tissue" rim glow is added at grazing angles
 *  - an optional spherical hole can be cut (coronary artery opening)
 */
/**
 * holes: up to MAX_HOLES spheres [{ c: Vector3, r }] in which the wall is not
 * drawn – openings of branch vessels (coronary artery, arch branches…).
 */
export function makeWallMaterial({ map = null, translucent = false, opacity = 0.42, rim = 0xff6a5a, rimStrength = 0.16, holes = [], key = 'wall' } = {}) {
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map, bumpMap: map, bumpScale: translucent ? 0.25 : 0.55,
    // moist tissue: soft sheen, not plastic highlights
    roughness: translucent ? 0.55 : 0.68,
    metalness: 0.0,
    transparent: translucent,
    opacity: translucent ? opacity : 1,
    side: translucent ? THREE.DoubleSide : THREE.FrontSide,
    depthWrite: !translucent
  });
  const hv = []; for (let i = 0; i < MAX_HOLES; i++) { const h = holes[i]; hv.push(h ? new THREE.Vector4(h.c.x, h.c.y, h.c.z, h.r) : new THREE.Vector4(0, 0, 0, 0)); }
  const holeU = { uHoles: { value: hv } };
  mat.userData.holes = holeU;
  const rimU = { uRimColor: { value: new THREE.Color(rim) }, uRim: { value: rimStrength } };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, beatUniforms, holeU, rimU);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aCenter; attribute vec3 aBeat; attribute float aPump; attribute float aChamber;
        uniform float uA; uniform float uV; uniform float uP; uniform float uAmp; uniform float uM;
        varying vec3 vWPos; varying float vCh;`)
      .replace('#include <begin_vertex>', `vec3 transformed = vec3(position);
        float beatScale = 1.0 - uAmp * (0.10 * aBeat.x * uA + 0.16 * aBeat.y * uV - 0.05 * aBeat.z * uP) - 0.12 * aPump * uM;
        transformed = aCenter + (transformed - aCenter) * beatScale;
        vCh = aChamber;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec4 uHoles[${MAX_HOLES}]; uniform vec3 uRimColor; uniform float uRim;
        varying vec3 vWPos; varying float vCh;
        // cheap 3D value noise for organic mottling of the tissue colour
        float hsh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <map_fragment>', `
        #ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv );
          // heart chambers: the thin lining pattern is faint; the muscle beneath shows through
          sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, vec3(0.78), 0.82 * vCh);
          diffuseColor *= sampledDiffuseColor;
        #endif`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        // streaky bundles of cardiac muscle fibres seen through the chamber lining
        if (vCh > 0.01) {
          float fib = vnoise(vec3(vWPos.x * 0.5, vWPos.y * 2.6, vWPos.z * 0.5 + vWPos.x * 0.3));
          diffuseColor.rgb *= mix(1.0, 0.8 + 0.4 * fib, vCh);
        }
        float mottle = 0.6 * vnoise(vWPos * 0.45) + 0.4 * vnoise(vWPos * 1.7);
        diffuseColor.rgb *= 0.86 + 0.24 * mottle;`)
      .replace('void main() {', `void main() {
        for (int i = 0; i < ${MAX_HOLES}; i++) { if (uHoles[i].w > 0.0 && distance(vWPos, uHoles[i].xyz) < uHoles[i].w) discard; }`)
      .replace('#include <opaque_fragment>', `
        float rimF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        outgoingLight += uRimColor * rimF * uRim;
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => key + (translucent ? '-t' : '-o');
  return mat;
}
