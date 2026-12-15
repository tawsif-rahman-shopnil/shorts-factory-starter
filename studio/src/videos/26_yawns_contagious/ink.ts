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
