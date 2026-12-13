/// <reference types="vite/client" />

declare module "vanta/src/vanta.net.js" {
  interface NetOptions {
    el: HTMLElement;
    THREE: typeof import("three") & { VertexColors: boolean };
    color: number;
    backgroundColor: number;
    points: number;
    maxDistance: number;
    spacing: number;
    showDots: boolean;
    mouseControls: boolean;
    touchControls: boolean;
    gyroControls: boolean;
  }

  interface NetEffect {
    destroy(): void;
  }

  export default function NET(options: NetOptions): NetEffect;
}
