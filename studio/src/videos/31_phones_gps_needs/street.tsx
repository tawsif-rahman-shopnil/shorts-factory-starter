import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import {LOOKS} from '../../engine/chars/charparts';
import {computePose} from '../../engine/chars/rig';
import {ease, type V3} from '../../engine/core/clock';
import {StreetClock, Town} from '../../engine/kits/downtown/town';
import {UNITS} from '../../engine/kits/downtown/townData';
import type {Tod} from '../../engine/look/look';
import {CREAM, INK, Screen, box, dial, line, type Pen} from './art';
import {TOWN, TOWN_SCALE, lerp} from './layout';
import {Handset} from './phone';
import type {Stage} from './stage';

// Town merges storefronts by material. Match the kit's Float32 edge positions
// and give both the inset pilasters and projecting signs 7 mm in world space.
const clearance=0.007/TOWN_SCALE[0];
const pilasterX=new Map<number,number>(), bladeX=new Map<number,number>();
for(const {x0,x1,side,blade} of UNITS){
  pilasterX.set(Math.fround(x0+0.01),x0+clearance);
  pilasterX.set(Math.fround(x1-0.01),x1-clearance);
  if(!blade) continue;
  const centre=side===1?x1-0.7:x0+0.7;
  for(const s of [-1,1]){
    const backing=centre+s*0.06;
    bladeX.set(Math.fround(backing+s*0.005),backing+s*clearance);
  }
}
function spaceStorefronts(root:THREE.Group|null){
  root?.traverse(obj=>{
    if(!(obj instanceof THREE.Mesh) || !obj.material.vertexColors) return;
    const {material,geometry}=obj;
    const edges=material.map?bladeX:pilasterX;
    const {position}=geometry.attributes;
    let changed=false;
    for(let i=0;i<position.count;i++){
      const x=edges.get(position.getX(i));
      if(x===undefined) continue;
      position.setX(i,x);
      changed=true;
    }
    if(!changed) return;
    position.needsUpdate=true;
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
  });
}

export function Corner({clock,tod}:{clock:number;tod:Tod}){
  return <group ref={spaceStorefronts} position={TOWN} scale={TOWN_SCALE}>
    <Town tod={tod}/><StreetClock hours={clock}/>
  </group>;
}

function stitching(g:Pen){
  g.beginPath();g.moveTo(14,32);g.lineTo(626,32);g.lineTo(595,425);
  g.quadraticCurveTo(552,542,320,566);g.quadraticCurveTo(88,542,45,425);g.closePath();
  g.fillStyle='#187e78';g.fill();g.lineWidth=19;g.strokeStyle=INK;g.stroke();
  g.save();g.setLineDash([23,18]);
  line(g,[[49,68],[78,415],[137,469],[320,526],[503,469],[561,415],[592,68]],'#91d3ae',8);
  g.restore();
  box(g,10,14,620,85,15,'#4ba899',INK,15);
  line(g,[[32,41],[606,41]],'#94dacc',9);
  dial(g,320,295,154,'#114c52');
  g.save();g.setLineDash([10,16]);g.beginPath();g.arc(320,295,167,0,Math.PI*2);
  g.lineWidth=9;g.strokeStyle=CREAM;g.stroke();g.restore();
}

export function Carry({st,f,cam}:{st:Stage;f:number;cam:THREE.Vector3}){
  const c=st.people[0], q=charPts(c,f,cam), pose=computePose(c,f,'front',1,cam);
  const yaw=Math.atan2(cam.x-c.p[0],cam.z-c.p[2]);
  const scale=LOOKS[c.who].scale??1;
  // The arm and the dress are yawing cut-outs. Resolve the hand and seam in their
  // common local frame, then layer the case between the hand and the front patch.
  const localX=(p:THREE.Vector3)=>(p.x-c.p[0])*Math.cos(yaw)-(p.z-c.p[2])*Math.sin(yaw);
  const seamX=localX(q.hips)+0.031, seamY=q.hips.y+0.101*pose.tsy*scale;
  const k=st.fx.tuck, slide=ease((k-0.79)/0.21);
  const heldX=localX(q.handR)+0.048-0.151*ease(k/0.64);
  const heldY=q.handR.y+0.058+0.113*ease(k/0.64);
  // The fingers release at the side seam. Rest the bottom of the case inside the hem.
  const phone:V3=[lerp(heldX,seamX,slide),lerp(heldY,seamY+0.069,slide),0.042];
  return <group position={c.p} rotation={[0,yaw,0]}>
    <Handset fx={st.fx} p={phone} size={0.184} yaw={-0.10*(1-k)}
      tilt={-0.036*(1-k)+0.14*Math.sin(Math.PI*k)}/>
    <group position={[seamX,seamY,0.078]} rotation={[0,0,pose.tilt-pose.lean]}>
      <Screen name="embroidered pocket" p={[0,0,0]} width={0.259} height={0.23}
        pixels={[640,578]} draw={stitching}/>
    </group>
  </group>;
}
