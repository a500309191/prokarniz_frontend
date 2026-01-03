import type { Config } from './types.ts'

export const config: Config = {
  scene: {
    environment: {
      color: 'white',
    },
  },
  camera: {
    fov: 45,
    aspect: window.innerWidth / window.innerHeight,
    near: 0.001,
    far: 1000,
  },
  renderer: {
    alpha: true,
    antialias: true,
  },
}
