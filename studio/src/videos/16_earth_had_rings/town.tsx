import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {CALENDAR, GROUND, houses, ROOF, STREET} from './layout';
import {paint} from './models';
import type {Fx} from './stage';

const box = new THREE.BoxGeometry();
type Block = {p: V3; s: V3; day: string; night: string; rot?: V3};

// The shadow is a projection in world space. The same penumbra travels over
// the roofs, down the facades and onto the road, leaving the far row sunlit.
function inShade(hex: string, middle: {value: number}) {
  const mat = lookToon({color: hex});
  const lite = mat.onBeforeCompile;
  mat.customProgramCacheKey = () => 'ring-shadow';
  mat.onBeforeCompile = (sh, renderer) => {
    lite.call(mat, sh, renderer);
    sh.uniforms.shadowMiddle = middle;
    sh.fragmentShader = 'uniform float shadowMiddle;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float xStreet = vPremW.x - ${ROOF.toFixed(1)};
      float centre = shadowMiddle - 0.086 * xStreet * xStreet + 0.24 * xStreet;
      float gap = abs(vPremW.z - centre - 0.35 * (vPremW.y + 1.89));
      float shade = (1.0 - smoothstep(1.41, 1.72, gap)) * smoothstep(-11.4, -9.7, vPremW.z);
      outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.16, 0.26, 0.49) + vec3(0.009, 0.018, 0.071), shade);
      #include <opaque_fragment>`);
  };
  return mat;
}

function blocks(block: (item: Block) => void, day: boolean) {
  const add = (p: V3, s: V3, sun: string, night: string, rot?: V3) => block({p, s, day: sun, night, rot});
  add([ROOF, GROUND - 0.17, -3], [120, 0.34, 140], '#d8b88a', '#2b2851');
  add([ROOF, GROUND + 0.012, STREET + 2.09], [50, 0.024, 2.38], '#b48668', '#38365e');
  add([ROOF, GROUND + 0.061, STREET + 0.42], [19, 0.122, 0.86], '#f5ce98', '#42476f');
  for (const [i, house] of houses.entries()) {
    const {x, width: w, top, wall, trim, awning, lit} = house;
    // Distant silhouettes extend the roofline behind both ends of the arc.
    const high = 0.43 + (i * 13 % 5) * 0.164;
    add([x * 1.45 - ROOF * 0.45 - 0.8, (GROUND + high) / 2, -13.78],
      [1.45 * w, high - GROUND, 3.34], houses[(i + 3) % houses.length].wall, '#3c416d');
    add([x, (GROUND + top) / 2, STREET - 1.05], [w, top - GROUND, 2.1], wall, i % 2 ? '#282950' : '#26375c');
    add([x, top + 0.042, STREET - 1.05], [w + 0.012, 0.084, 2.258], trim, '#5c6794');
    for (const j of [-1, 0, 1]) {
      const wx = x + w * j * 0.288, wy = top - 0.414, ww = Math.min(w * 0.21, 0.393);
      add([wx, wy, STREET + 0.036], [ww, 0.558, 0.064], '#733f35', '#111a33');
      add([wx, wy, STREET + 0.082], [ww - 0.054, 0.472, 0.016], '#537794',
        lit && j === 1 && !day ? '#ffb747' : '#364176');
      add([wx, wy + 0.072, STREET + 0.105], [ww - 0.033, 0.026, 0.017], trim, '#191b36');
      add([wx, wy, STREET + 0.125], [0.023, 0.487, 0.016], trim, '#191b36');
    }
    if (!day) continue;
    add([x - 0.183 * w, GROUND + 0.66, STREET + 0.048], [w * 0.29, 1.107, 0.09], '#704337', '#271945');
    add([x + 0.19 * w, GROUND + 0.94, STREET + 0.04], [w * 0.251, 0.56, 0.069], '#43647a', '#303453');
    add([x, GROUND + 1.38, STREET + 0.221], [w * 0.91, 0.079, 0.51], awning ?? trim, '#554e87', [0.31, 0, 0]);
    if (i % 2) add([x + 0.19 * w, top + 0.324, STREET - 0.978], [0.31 * w, 0.47, 0.719], trim, '#47578a');
  }
  add([ROOF, -0.926, 5.55], [18, 1.852, 16], '#e1b67f', '#414d78');
  add([ROOF, 0.273, -2.26], [15.94, 0.534, 0.287], '#b77652', '#343b63');
  add([ROOF, 0.58, -2.26], [16, 0.079, 0.34], '#f9d59d', '#849ac1');
  const [x, , z] = CALENDAR;
  add([x + 0.99, 1.423, z - 1.08], [3, 2.834, 2], '#edce92', '#445886');
  add([x + 0.99, 2.894, z - 1.08], [3.16, 0.108, 2.16], '#fff0ce', '#91abcc');
  add([x + 1.252, 1, z - 0.043], [1.02, 1.99, 0.06], '#563328', '#242544');
}

export function Town({fx}: {fx: Fx}) {
  const day = fx.name === 'shadow';
  const {parts, centre} = useMemo(() => {
    const centre = {value: 0}, paints = new Map<string, THREE.Material>();
    const parts: React.ReactNode[] = [];
    blocks(({p, s, day: sun, night, rot}) => {
      if (day && !paints.has(sun)) paints.set(sun, inShade(sun, centre));
      parts.push(<mesh key={parts.length} position={p} scale={s} rotation={rot} geometry={box}
        material={day ? paints.get(sun) : paint(night, false)} castShadow={day} receiveShadow={day} dispose={null} />);
    }, day);
    return {parts, centre};
  }, [day]);
  centre.value = -9.37 + 9.31 * fx.cast;
  return <group name="India terrace and upper storeys">{parts}</group>;
}
