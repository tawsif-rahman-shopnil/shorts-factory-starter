import React from 'react';
import {across, cream, ink, Model, Panel, rect, Solid, stroke, texture, wheel} from './model';

function cabin(m: Model) {
  const frame = '#213544', wall = '#669799', sill = '#b1cfc1';
  m.block('#62595b', [0, -0.093, 0], [3.56, 0.186, 3.26]);
  m.block(wall, [-1.672, 1.284, -0.36], [0.185, 2.58, 2.338]);
  m.block(wall, [-0.151, 0.351, -1.397], [3.036, 0.704, 0.126]);
  m.block(wall, [1.391, 0.36, 0], [0.15, 0.72, 2.844]);
  m.block(wall, [-0.119, 2.4, -1.392], [3.115, 0.517, 0.134]);
  m.block(wall, [1.39, 2.403, 0], [0.151, 0.521, 2.848]);
  m.block(cream, [-0.051, 2.644, 0], [3.353, 0.157, 3.1]);
  for (const x of [-1.497, 1.307]) m.block(frame, [x, 1.43, -1.317], [0.125, 1.572, 0.142]);
  for (const y of [0.724, 2.123]) {
    m.block(frame, [-0.095, y, -1.305], [2.754, 0.074, 0.118]);
    m.block(frame, [1.311, y, 0.055], [0.138, 0.086, 2.526]);
  }
  // Frame the driver and controls through the open window, above the seat.
  m.block('#2161a2', [-0.12, 0.153, 0.792], [3.02, 1.08, 0.124]);
  m.block('#93deed', [-0.12, 0.31, 0.862], [3.01, 0.18, 0.038]);
  m.block(frame, [-0.12, 0.708, 0.79], [3.045, 0.08, 0.148]);
  m.block(sill, [-0.12, 0.758, 0.79], [3.065, 0.042, 0.185]);
  // The driver's hip is at 0.5 m. Keep the seat back behind the silhouette.
  m.part(wheel, frame, [0, 0.178, 0], [0.073, 0.34, 0.073]);
  m.block('#6d3530', [0, 0.413, 0], [0.476, 0.112, 0.543]);
  m.block('#7f4135', [-0.272, 0.67, -0.064], [0.114, 0.653, 0.48], [0, 0, 0.112]);

  m.block('#285459', [0.96, 0.298, -0.41], [0.734, 0.593, 1.724]);
  m.block(sill, [0.915, 0.602, -0.414], [0.852, 0.107, 1.795]);
  m.block(frame, [1.048, 0.755, -0.592], [0.34, 0.275, 1.243]);
  for (const z of [-0.63, -0.39, -0.15]) {
    m.part(wheel, '#d4cba5', [0.86, 0.757, z], [0.088, 0.046, 0.088], [0, 0, Math.PI / 2]);
  }
  m.part(wheel, ink, [0.61, 0.662, 0.231], [0.092, 0.094, 0.092], across);
  m.block('#403943', [0.565, 0.738, 0.233], [0.038, 0.208, 0.046], [0, 0, 0.48]);
  m.part(wheel, '#dd4d2d', [0.513, 0.833, 0.232], [0.05, 0.132, 0.05], across);
}
export function Cab() {
  const gauges = texture('cab-dials', 512, 128, g => {
    rect(g, 0, 0, 512, 128, 8, '#28323e');
    for (const x of [82, 256, 430]) {
      g.beginPath(); g.arc(x, 70, 44, Math.PI, 2 * Math.PI);
      g.strokeStyle = cream; g.lineWidth = 9; g.stroke();
      stroke(g, [[x, 77], [x + (256 - x) / 9, 37]], '#f06637', 6);
      rect(g, x - 22, 90, 44, 8, 4, '#a2dbb0');
    }
  });
  return <>
    <Solid id="driver cab" build={cabin}/>
    <Panel name="gauges" p={[1.048, 0.751, 0.041]} w={0.32} h={0.142} map={gauges}/>
  </>;
}
