// SOLIDS for the checkers - "Yamaguchi" (Japan kit) + gate waivers (every waiver needs a reason the user accepted).
import {japanSolids} from '../../engine/kits/japan/japanData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...japanSolids()];
export const LOGIC_SOLIDS: Box[] = japanSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('platform'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
