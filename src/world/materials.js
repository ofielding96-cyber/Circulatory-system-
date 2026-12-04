import * as THREE from 'three';

// Uniforms shared by every vessel / chamber wall so one update per frame drives
// the heartbeat everywhere.
export const beatUniforms = {
  uA: { value: 0 }, uV: { value: 0 }, uP: { value: 0 }, uAmp: { value: 1 },
  uTime: { value: 0 }
};

/**
 * Wall material: MeshStandardMaterial patched so that
 *  - vertices move with the cardiac cycle (aCenter / aBeat attributes)
 *  - a "wet tissue" rim glow is added at grazing angles
 *  - an optional spherical hole can be cut (coronary artery opening)
 */
export function makeWallMaterial({ map = null, translucent = false, opacity = 0.42, rim = 0xff6a5a, rimStrength = 0.35, hole = null, key = 'wall' } = {}) {
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map, bumpMap: map, bumpScale: translucent ? 0.3 : 0.9,
    roughness: translucent ? 0.35 : 0.48,
    metalness: 0.0,
    transparent: translucent,
    opacity: translucent ? opacity : 1,
    side: translucent ? THREE.DoubleSide : THREE.FrontSide,
    depthWrite: !translucent
  });
  const holeU = hole || { uHoleC: { value: new THREE.Vector3() }, uHoleR: { value: 0 } };
  mat.userData.hole = holeU;
  const rimU = { uRimColor: { value: new THREE.Color(rim) }, uRim: { value: rimStrength } };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, beatUniforms, holeU, rimU);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aCenter; attribute vec3 aBeat;
        uniform float uA; uniform float uV; uniform float uP; uniform float uAmp;
        varying vec3 vWPos;`)
      .replace('#include <begin_vertex>', `vec3 transformed = vec3(position);
        float beatScale = 1.0 - uAmp * (0.10 * aBeat.x * uA + 0.16 * aBeat.y * uV - 0.05 * aBeat.z * uP);
        transformed = aCenter + (transformed - aCenter) * beatScale;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec3 uHoleC; uniform float uHoleR; uniform vec3 uRimColor; uniform float uRim;
        varying vec3 vWPos;`)
      .replace('void main() {', `void main() {
        if (uHoleR > 0.0 && distance(vWPos, uHoleC) < uHoleR) discard;`)
      .replace('#include <opaque_fragment>', `
        float rimF = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        outgoingLight += uRimColor * rimF * uRim;
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => key + (translucent ? '-t' : '-o');
  return mat;
}
