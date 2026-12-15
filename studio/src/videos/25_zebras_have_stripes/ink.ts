export type G = CanvasRenderingContext2D;
export const INK = '#291e28', IVORY = '#fff9eb', BLUE = '#1d7677', RED = '#cc472b', GOLD = '#ffb53c';
type Path = Path2D | string;
const asPath = (p: Path) => typeof p === 'string' ? new Path2D(p) : p;
export function oval(x:number,y:number,rx:number,ry=rx,a=0) {
  const p=new Path2D();
  p.ellipse(x,y,rx,ry,a,0,2*Math.PI);
  return p;
}
export function box(x:number,y:number,w:number,h:number,r:number) {
  const p=new Path2D();
  p.roundRect(x,y,w,h,r);
  return p;
}
export function line(g:G,path:Path,color=INK,width=9) {
  g.lineWidth=width;
  g.strokeStyle=color;
  g.stroke(asPath(path));
}
export function fill(g:G,path:Path,color:string,edge=0,ink=INK) {
  const p=asPath(path);
  g.fillStyle=color;
  g.fill(p);
  if(edge) line(g,p,ink,edge);
}
export function clip(g:G,p:Path,draw:()=>void) {
  g.save(); g.clip(asPath(p)); draw(); g.restore();
}
export function local(g:G,x:number,y:number,k:number,draw:()=>void,angle=0) {
  g.save(); g.translate(x,y); g.rotate(angle); g.scale(k,k); draw(); g.restore();
}
// Draw a continuous partial stroke. The returned tip also positions the pencil.
export function trace(g:G,points:[number,number][],t:number,col:string,width:number) {
  const last=points.length-1, n=Math.max(0,Math.min(1,t))*last;
  const q=Math.min(last-1,Math.floor(n)), f=n-q;
  const x=points[q][0]*(1-f)+points[q+1][0]*f, y=points[q][1]*(1-f)+points[q+1][1]*f;
  if(n>0){
    const p=new Path2D();
    p.moveTo(...points[0]);
    for(let i=1;i<=q;i++) p.lineTo(...points[i]);
    p.lineTo(x,y); line(g,p,col,width);
  }
  return {x,y};
}
export function pencil(g:G,x:number,y:number,angle:number,length:number,thick:number) {
  local(g,x,y,thick,()=>{
    const w=length/thick;
    fill(g,'M0 0 L75 -22 L'+w+' -22 V22 H75 Z','#ffbf37',7);
    fill(g,'M0 0 L75 -22 Q64 -12 75 0 Q64 12 75 22 Z','#f2c388',5);
    fill(g,'M0 0 L27 -8 V8 Z',INK,3);
    fill(g,'M75 8 H'+w+' V21 H75 Z','#c76829');
    line(g,'M81 -11 H'+(w-25),'#ffdd77',6);
    fill(g,box(w-45,-23,45,46,4),'#89a2a6',5);
    fill(g,box(w,-21,44,42,9),'#e87860',5);
    line(g,'M'+(w-32)+' -19 v38 m18 -38 v38','#455564',4);
  },angle);
}
