import React, {useLayoutEffect, useRef} from 'react';
import * as THREE from 'three';
import {faces, rim, table} from './motifs';
import {pitch} from './layout';

// Build one rigid crystal with an ink lip, eight sloped faces and an offset
// table. All instances below have identical dimensions, even at maximum strain.
function cutCrystal() {
  const position:number[]=[], color:number[]=[];
  type P = [number,number,number];
  const point=([x,y]:number[],z:number,k=1):P=>[x*k/1000,-y*k/1000,z/1000];
  function triangle(a:P,b:P,c:P,hex:string) {
    const col=new THREE.Color(hex).toArray();
    position.push(...a,...b,...c); color.push(...col,...col,...col);
  }
  for(let i=0;i<rim.length;i++) {
    const j=(i+1)%8;
    const a=point(rim[i],3),b=point(rim[j],3),s=point(table[i],37),t=point(table[j],37);
    const p=point(rim[i],-12,1.061),q=point(rim[j],-12,1.061);
    const r=point(rim[i],-41,0.77),u=point(rim[j],-41,0.77);
    triangle(r,u,q,'#182037'); triangle(r,q,p,'#182037');
    triangle(p,q,b,'#291f36'); triangle(p,b,a,'#291f36');
    triangle(a,s,t,faces[i]); triangle(a,t,b,faces[i]);
    triangle([0,0,0.037],t,s,faces[8]);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  g.computeVertexNormals();
  return g;
}
const stone=cutCrystal();
const material=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false});
const rows=11, columns=20;
export function Crystals({gap,isolate}:{gap:number;isolate:number}) {
  const ref=useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(()=>{
    const mesh=ref.current!;
    const transform=new THREE.Matrix4(), tone=new THREE.Color(), step=pitch(gap);
    for(let j=0;j<rows;j++) for(let i=0;i<columns;i++) {
      const idx=j*columns+i, col=i-columns/2+0.5-0.5*(j%2);
      const hero=j===0 && col===-0.5;
      const y=-j*(0.176+0.046*gap),z=-Math.min(0.14,j*0.014);
      mesh.setMatrixAt(idx,transform.makeTranslation(col*step,y,z));
      const light=hero ? 1 : Math.max(0.047,0.9*Math.exp(-0.48*j))*(1-0.85*isolate);
      mesh.setColorAt(idx,tone.setRGB(light,light,0.06+0.94*light));
    }
    mesh.instanceMatrix.needsUpdate=true;
    mesh.instanceColor!.needsUpdate=true;
  },[gap,isolate]);
  return <instancedMesh ref={ref} args={[stone,material,rows*columns]} name="crystal lattice"
    frustumCulled={false} layers={3} dispose={null}/>;
}
