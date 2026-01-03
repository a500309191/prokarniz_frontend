import * as THREE from 'three'
import { config } from '@src/context/drawing/core/config/config.ts'

export function initRenderer() {
  const renderer = new THREE.WebGLRenderer({ ...config.renderer })
  renderer.setSize(window.innerWidth, window.innerHeight)
  return renderer
}
