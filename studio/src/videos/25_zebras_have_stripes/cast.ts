import {LOOKS, SHAPES, type Look, type Who} from '../../engine/chars/charparts';

// The library's two field scientists have no built-in ids in this studio version.
// Give them independent texture keys, keeping the engine cast and geometry intact.
function cast(id: string, base: Who, costume: Partial<Look>): Who {
  const key = id as Who;
  LOOKS[key] = {...LOOKS[base], ...costume};
  SHAPES[key] = {...SHAPES[base]};
  return key;
}
export const mechanic = cast('mechanic','man',{
  main:'#f6e9c6', second:'#3873a1', hatCol:'#39668e', accent:'#f7ae39',
  hair:'#532d24', mustache:false, bigArms:true,
});
export const teacher = cast('teacher','expert',{
  hair:'#50312b', hairStyle:'bun', glasses:true, outfit:'suit',
  main:'#237c78', second:'#fff0cb', accent:'#e2953d', pants:'#34354a', scale:1,
});
