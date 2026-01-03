import * as THREE from 'three'
import CameraControls from 'camera-controls'

export function initControls(camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer) {
  CameraControls.install({ THREE: THREE })
  const controls = new CameraControls(camera, renderer.domElement)
  controls.maxPolarAngle = 0
  return controls
}
