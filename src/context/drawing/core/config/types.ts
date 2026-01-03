export type Config = {
  scene: {
    environment: {
      color: string
    }
  }
  camera: {
    fov: number
    aspect: number
    near: number
    far: number
  }
  renderer: {
    alpha: boolean
    antialias: boolean
  }
}
