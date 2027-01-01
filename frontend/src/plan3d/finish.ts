import * as THREE from "three";
import { FINISHES, type Flooring, FLOORINGS } from "./slots";

// Furniture that looks like what it is made of: the grain of wood, the weave of cloth, the shine of metal. Everything
// is worked out on the graphics card from where each point is in its piece, so there is no picture to load.
// Each point has a number: what it is made of (its place in FINISHES, from 1) times four, plus the side of the shape the
// grain follows (0 to 2). Zero is the plain surface.

export const furniture = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.02 });
/** The same with finishes, for the pieces that have some: the others stay as light to draw as before. */
export const finished = furniture.clone();
export const finishMark = (finish: string | null, along: number) => (finish ? (FINISHES as readonly string[]).indexOf(finish) + 1 : 0) * 4 + (finish ? along : 0);

/** The slab of a floor, in its color and its material. It is drawn where it lies, so the boards go on from one to the next. */
export function floorSlab(w: number, d: number, x: number, z: number, made: Flooring, hex: string) {
  const shape = new THREE.BoxGeometry(w, 0.04, d).translate(x, -0.02, z); const n = shape.getAttribute("position").count; const { b, g, r } = new THREE.Color(hex);
  shape.setAttribute("color", new THREE.BufferAttribute(Float32Array.from({ length: n * 3 }, (_, i) => [r, g, b][i % 3]), 3));
  shape.setAttribute("finish", new THREE.BufferAttribute(new Float32Array(n).fill((FINISHES.length + 1 + FLOORINGS.indexOf(made)) * 4), 1));
  return shape;
}
const floor = (...names: Flooring[]) => names.map((name) => `kind == ${FINISHES.length + 1 + FLOORINGS.indexOf(name)}`).join(" || ");

const is = (...names: Array<(typeof FINISHES)[number]>) => names.map((name) => `kind == ${FINISHES.indexOf(name) + 1}`).join(" || ");
finished.customProgramCacheKey = () => "homedeck-finish";
finished.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nattribute float finish; varying float vFinish; varying vec3 vSpot;")
    .replace("#include <begin_vertex>", "#include <begin_vertex>\nvFinish = finish; vSpot = position;");
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>
varying float vFinish; varying vec3 vSpot;
float dots( vec3 p ) { return fract( sin( dot( p, vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 ); }
float cloud( vec3 p ) {
  vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); vec2 o = vec2( 0.0, 1.0 );
  return mix( mix( mix( dots( i ), dots( i + o.yxx ), f.x ), mix( dots( i + o.xyx ), dots( i + o.yyx ), f.x ), f.y ), mix( mix( dots( i + o.xxy ), dots( i + o.yxy ), f.x ), mix( dots( i + o.xyy ), dots( i + o.yyy ), f.x ), f.y ), f.z );
}
// How much of a joint, half as wide as \`wide\`, is seen at \`v\`, where one step on the screen is \`far\`.
float joint( float v, float wide, float far ) { return ( 1.0 - smoothstep( wide, wide + far, abs( fract( v + 0.5 ) - 0.5 ) ) ) * min( 1.0, 2.5 * wide / far ); }`)
    // What is too small to be seen from here fades out instead of flickering.
    .replace("#include <color_fragment>", `#include <color_fragment>
int mark = int( vFinish + 0.5 ), kind = mark / 4, along = mark - kind * 4; float fine = length( fwidth( vSpot ) ); vec2 at = vSpot.xz, step1 = fwidth( at ) + 1e-5;
if ( ${is("wood")} ) {
  vec3 q = along == 0 ? vSpot : along == 1 ? vSpot.yxz : vSpot.zyx; q += 0.018 * cloud( q * vec3( 2.2, 7.0, 7.0 ) );
  float grain = cloud( q * vec3( 1.6, 26.0, 26.0 ) ) * 0.62 + cloud( q * vec3( 5.0, 90.0, 90.0 ) ) * 0.38 * ( 1.0 - smoothstep( 0.004, 0.014, fine ) );
  diffuseColor.rgb *= 0.7 + 0.5 * grain;
} else if ( ${is("fabric")} ) {
  vec3 w = sin( vSpot * 420.0 ); diffuseColor.rgb *= 0.93 + 0.14 * cloud( vSpot * 38.0 ) + 0.09 * ( w.x + w.y + w.z ) * ( 1.0 - smoothstep( 0.002, 0.007, fine ) );
} else if ( ${is("boucle")} ) {
  diffuseColor.rgb *= 0.74 + 0.4 * cloud( vSpot * 62.0 ) * ( 1.0 - smoothstep( 0.008, 0.02, fine ) ) + 0.2 * smoothstep( 0.008, 0.02, fine );
} else if ( ${is("leather")} ) {
  diffuseColor.rgb *= 0.84 + 0.2 * cloud( vSpot * 9.0 ) + 0.12 * cloud( vSpot * 120.0 ) * ( 1.0 - smoothstep( 0.004, 0.01, fine ) );
} else if ( ${is("stone")} ) {
  float vein = 1.0 - abs( 2.0 * ( cloud( vSpot * 3.1 ) * 0.62 + cloud( vSpot * 8.0 + 4.0 ) * 0.38 ) - 1.0 );
  diffuseColor.rgb *= 1.0 - 0.36 * pow( vein, 14.0 ) - 0.07 * cloud( vSpot * 5.0 );
} else if ( ${floor("wood", "deck")} ) {
  bool deck = ${floor("deck")}; float wide = deck ? 0.13 : 0.17, row = floor( at.y / wide ), along = at.x / 1.7 + dots( vec3( row, 3.0, 7.0 ) ), board = floor( along );
  float grain = cloud( vec3( at.x * 1.7 + board * 9.0, at.y * 24.0, row ) ) * 0.6 + cloud( vec3( at.x * 6.0, at.y * 85.0, row ) ) * 0.4 * ( 1.0 - smoothstep( 0.004, 0.014, fine ) );
  diffuseColor.rgb *= ( 0.8 + 0.2 * dots( vec3( row, board, 1.0 ) ) + 0.3 * ( grain - 0.4 ) ) * ( 1.0 - ( deck ? 0.75 : 0.4 ) * joint( at.y / wide, deck ? 0.035 : 0.012, step1.y / wide ) ) * ( 1.0 - 0.4 * joint( along, 0.0014, step1.x / 1.7 ) );
} else if ( ${floor("tile")} ) {
  vec2 t = at / 0.6, one = floor( t ); diffuseColor.rgb *= ( 0.86 + 0.07 * dots( vec3( one, 2.0 ) ) ) * ( 1.0 - 0.45 * max( joint( t.x, 0.006, step1.x / 0.6 ), joint( t.y, 0.006, step1.y / 0.6 ) ) );
} else if ( ${floor("stone")} ) {
  vec3 q = vSpot * 0.9; float vein = 1.0 - abs( 2.0 * ( cloud( q * 1.6 ) * 0.62 + cloud( q * 4.4 + 4.0 ) * 0.38 ) - 1.0 );
  diffuseColor.rgb *= ( 1.0 - 0.34 * pow( vein, 16.0 ) - 0.07 * cloud( q * 3.0 ) ) * ( 1.0 - 0.16 * max( joint( at.x / 1.2, 0.002, step1.x / 1.2 ), joint( at.y / 1.2, 0.002, step1.y / 1.2 ) ) );
} else if ( ${floor("concrete")} ) {
  diffuseColor.rgb *= 0.82 + 0.22 * cloud( vSpot * 1.3 ) + 0.12 * cloud( vSpot * 5.0 ) + 0.05 * cloud( vSpot * 40.0 ) * ( 1.0 - smoothstep( 0.01, 0.03, fine ) );
} else if ( ${floor("carpet")} ) {
  diffuseColor.rgb *= 0.86 + 0.08 * cloud( vSpot * 4.0 ) + 0.24 * ( cloud( vSpot * 75.0 ) - 0.5 ) * ( 1.0 - smoothstep( 0.008, 0.024, fine ) );
} else if ( ${floor("grass")} ) {
  diffuseColor.rgb *= 0.56 + 0.2 * cloud( vSpot * 2.2 ) + 0.5 * ( cloud( vSpot * vec3( 46.0 ) ) - 0.5 ) * ( 1.0 - smoothstep( 0.012, 0.04, fine ) );
} else if ( ${floor("rock")} ) {
  float row = floor( at.y / 0.42 ); vec2 t = vec2( at.x / 0.64 + 0.5 * mod( row, 2.0 ) + 0.16 * dots( vec3( row, 1.0, 1.0 ) ), at.y / 0.42 ); t += 0.05 * ( cloud( vSpot * 7.0 ) - 0.5 );
  diffuseColor.rgb *= ( 0.74 + 0.3 * dots( vec3( floor( t ), 5.0 ) ) + 0.14 * cloud( vSpot * 16.0 ) ) * ( 1.0 - 0.5 * max( joint( t.x, 0.02, step1.x / 0.64 ), joint( t.y, 0.03, step1.y / 0.42 ) ) );
}`)
    .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor = ${is("metal")} ? 0.3 : ${is("glass", "gloss")} ? 0.12 : ${is("leather", "stone")} ? 0.36 : ${is("fabric", "boucle", "matte")} || ${floor("carpet", "grass", "rock")} ? 1.0 : ${floor("tile", "stone")} ? 0.62 : ${floor("concrete")} ? 0.55 : roughnessFactor;`)
    .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
if ( ${is("metal")} ) metalnessFactor = 0.35;`)
    // There is nothing around the house to be mirrored: bands of light stand for a room.
    .replace("#include <opaque_fragment>", `
if ( ${is("metal", "glass", "gloss", "stone", "leather")} ) {
  vec3 eye = normalize( vViewPosition ), back = inverseTransformDirection( reflect( - eye, normal ), viewMatrix ); float rim = pow( 1.0 - clamp( dot( eye, normal ), 0.0, 1.0 ), 3.0 );
  float band = smoothstep( 0.35, 0.95, sin( back.y * 3.4 + back.x * 2.3 + vSpot.x * 1.4 + vSpot.y * 1.9 ) );
  if ( ${is("metal")} ) outgoingLight *= 0.84 + 0.62 * band; else if ( ${is("glass")} ) outgoingLight = mix( outgoingLight, vec3( 1.0 ), 0.34 * band + 0.3 * rim ); else outgoingLight += ( ${is("gloss")} ? 0.13 : 0.045 ) * ( band + rim );
}
#include <opaque_fragment>`);
};
