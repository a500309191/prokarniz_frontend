import * as THREE from 'three'
import { config } from '@src/context/drawing/core/config/config.ts'

export function initScene() {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(config.scene.environment.color)
  return scene
}
