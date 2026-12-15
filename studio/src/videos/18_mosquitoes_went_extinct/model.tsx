import React from 'react';
import {Art, Block, box, cream, dark, gold, ink, oval, path, teal, type Print} from './art';
import {crank, modelY, modelZ, paper, rise, tokens} from './layout';
import {beetle, bloom, fish, paperFrog} from './specimens';
import type {Fx} from './stage';
import {Book} from './guide';

const board: Print = g => {
  box(g, 5, 10, 990, 978, 78, '#bc773b', 12);
  box(g, 15, 19, 970, 945, 72, cream, 11);
  box(g, 38, 55, 924, 860, 91, '#7fc8bc', 6, teal);
  path(g, 'M43 375 Q217 171 420 304 T959 288 L959 820 Q959 912 851 912 H137 Q43 912 43 769Z', '#4098a6');
  for (let j = 0; j < 12; j++) {
    const x = 89 + j * 69, y = 558 + 113 * Math.sin(j * 3.53);
    oval(g, x, y, 29, 5, '#8ce3d6');
  }
  for (const [x, y] of [[78, 138], [922, 138], [78, 854], [922, 854]]) {
    oval(g, x, y, 12, 22, gold, 6);
  }
};
const socket: Print = g => {
  oval(g, 500, 500, 468, 468, '#ffbf3d', 37);
  oval(g, 500, 500, 395, 395, dark, 27);
  oval(g, 500, 500, 333, 333, null, 12, '#78baab');
};
const string: Print = g => {
  box(g, 0, 120, 1000, 760, 30, ink);
  box(g, 0, 280, 1000, 375, 30, '#ffe298');
};
const pictures = [fish, paperFrog, bloom];
function Face({fx, reverse}: {fx: Fx; reverse: boolean}) {
  const k = reverse ? fx.tilt : 0;
  return <group rotation={[reverse ? Math.PI : 0, 0, 0]}>
    <Art draw={board} w={0.794} h={0.415} p={[0, 0, 0.018]} res={1024} />
    {tokens.map(([x, y], i) => {
      const a = Math.atan2(y, x), d = Math.hypot(x, y), turn = [-0.6, 0.47, -0.83][i] * k;
      return <group key={i}>
        <Art draw={string} p={[x * 0.5, y * 0.5, 0.026 + i * 0.007]} rot={a}
          w={d} h={0.017} res={128} />
        <group position={[x, y, 0.055 + i * 0.007]} rotation={[k * 0.42, 0, turn]}>
          <Art draw={pictures[i]} p={[0, 0, 0]} w={[0.214, 0.178, 0.201][i]} cast
            res={i === 2 ? 1024 : 768} />
        </group>
      </group>;
    })}
    <Art draw={socket} p={[0, 0.024, 0.047]} w={0.158} />
    {!reverse && <Art draw={beetle} w={0.132} rot={(fx.replace - 1) * 0.46}
      p={[-0.139 * (1 - fx.replace), -0.121 + 0.145 * fx.replace, 0.088 + 0.051 * Math.sin(fx.replace * Math.PI)]} cast />}
  </group>;
}

// In the close view the right scientist is out of frame. The white sleeve
// follows the same crank from the outer edge of the shot through the turn.
const sleeve: Print = g => {
  path(g, 'M48 418 L608 387 L676 124 L1007 23 V970 L652 817 L609 613 L48 611Z', '#fffaf2', 42);
  path(g, 'M48 418 L635 390 L635 603 L48 611Z', '#3a2a2c');
  path(g, 'M688 120 L703 830', null, 19);
};
const fist: Print = g => oval(g, 500, 500, 427, 427, '#3a2a2c', 77);
function CrankHand({angle}: {angle: number}) {
  const dy = crank * Math.sin(angle), z = -crank * Math.cos(angle);
  return <group position={[0.491, dy + 0.026, z + 0.064]}>
    <group rotation={[0, 0, -0.09 - dy * 0.64]}>
      <Art draw={sleeve} p={[0.303, 0, 0]} w={0.626} h={0.116} />
      <Art draw={fist} p={[0, 0, 0.013]} w={0.079} />
    </group>
  </group>;
}

// Two independent prints ride the same horizontal axle. Even at the vertical
// midpoint of the turn the rim and the paper tokens clear the book.
export function Model({fx}: {fx: Fx}) {
  const y = modelY - rise * (1 - fx.lift);
  const angle = -1.17 + 0.62 * fx.lift + Math.PI * fx.rotate;
  return <>
    <Book />
    <group position={[0, y, modelZ]} name="two-sided pond model">
      {[-1, 1].map(s => <group key={s} position={[0.435 * s, 0, 0]}>
        <Block p={[0, (paper - y) / 2 + 0.004, 0]} s={[0.035, y - paper - 0.008, 0.062]} col={dark} />
        <Block p={[0, 0, 0]} s={[0.112, 0.048, 0.047]} col="#d79030" />
        <group position={[0.034 * s, 0, 0]} rotation={[s < 0 ? 0 : Math.PI * fx.rotate, 0, 0]}>
          <Block p={[0, 0, -crank / 2]} s={[0.028, 0.029, crank]} col="#965029" />
          <Block p={[0, 0, -crank]} s={[0.069, 0.065, 0.089]} col={gold} />
        </group>
      </group>)}
      {fx.name === 'outcomes' && <CrankHand angle={Math.PI * fx.rotate} />}
      <group rotation={[angle, 0, 0]}>
        <Block p={[0, 0, 0]} s={[0.784, 0.393, 0.021]} col="#94542c" />
        <Face fx={fx} reverse={false} />
        <Face fx={fx} reverse />
      </group>
    </group>
  </>;
}
