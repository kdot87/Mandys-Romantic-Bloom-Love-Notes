
export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  speedY: number;
  speedX: number;
  rotationSpeed: number;
  opacity: number;
  emoji: string;
}

export enum AppStage {
  GREETING = 'GREETING',
  BLOOMING = 'BLOOMING'
}
