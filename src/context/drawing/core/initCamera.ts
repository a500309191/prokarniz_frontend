import * as THREE from 'three'
import { config } from '@src/context/drawing/core/config/config.ts'

export function initCamera() {
  return new THREE.PerspectiveCamera(
    config.camera.fov,
    config.camera.aspect,
    config.camera.near,
    config.camera.far
  )
}
