import type {V3} from '../../engine/core/clock';
import {COACH_L, COACH_Z0, COACH_Z1, PLAT, TRACK_Y, TRACK_Z} from '../../engine/kits/japan/japanData';

// All car positions measure distance along the track to their rear wall.
// A straight platform and a circular main line use the same rolling stock.
export const L = COACH_L, halfWidth = (COACH_Z1 - COACH_Z0) / 2;
export const gap = 1.2, pitch = L + gap, tailLength = 2 * pitch;
export const station: V3 = [PLAT.x1 + 18, TRACK_Y, TRACK_Z];
export const cabX = -74;
export const edge = PLAT.z0 - TRACK_Z, postZ = edge + 0.7;
export const radius = 125, pivot = L / 2;
export const xHeight = 2.55, xRadius = 0.85;
export const tagZ = 1.015, tagY = 1.41, jointY = 0.905;
export const windowZ = halfWidth - 0.46;

// Choose the angle by the chord between coupler centres. Every pair of
// connected coaches meets at the same point, even at the bend.
export const angle = (s: number) => 2 * Math.atan(pitch / (2 * radius)) * s / pitch;
export function along(s: number, y: number, z = 0): V3 {
  const a = angle(s);
  return [pivot + (radius - z + 0.041) * Math.sin(a), y, radius - (radius - z + 0.041) * Math.cos(a)];
}
export function rearAt(s: number, curved: boolean): V3 {
  if (!curved) return [s, 0, 0];
  const a = angle(s);
  return [pivot * (1 - Math.cos(a)) + radius * Math.sin(a), 0,
    radius * (1 - Math.cos(a)) - pivot * Math.sin(a)];
}
export type Room = 'platform' | 'line' | 'cab';
export type Railway = {
  room: Room;
  beat: string;
  night: boolean;
  // Distance the scenery has travelled past the camera's reference car.
  travel: number;
  tail: number;
  front: number;
  post: number;
  release: number;
  glow: number;
  following?: number;
};
