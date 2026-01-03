import * as THREE from 'three'
import CameraControls from 'camera-controls'
import { initScene } from '@src/context/drawing/core/initScene.ts'
import { initCamera } from '@src/context/drawing/core/initCamera.ts'
import { initRenderer } from '@src/context/drawing/core/initRenderer.ts'
import { initControls } from '@src/context/drawing/core/initControls.ts'

class Drawing {
  public scene: THREE.Scene
  public camera: THREE.PerspectiveCamera
  public renderer: THREE.WebGLRenderer
  public canvas: HTMLCanvasElement
  public controls: CameraControls
  public clock: THREE.Clock

  constructor(container: HTMLDivElement) {
    this.scene = initScene()
    this.camera = initCamera()
    this.renderer = initRenderer()
    this.canvas = this.renderer.domElement
    this.controls = initControls(this.camera, this.renderer)
    this.clock = new THREE.Clock()

    const g = new THREE.BoxGeometry(0.1, 0.1, 0.1)
    const m = new THREE.MeshMatcapMaterial({ color: 'red' })
    const mesh = new THREE.Mesh(g, m)
    this.scene.add(mesh)

    container.appendChild(this.renderer.domElement)
    this.setupWindowResizeHandler()
    this.controls.setLookAt(0, 5, 0, 0, 0, 0, true)

    this.setupWindowResizeHandler()

    this.clock.start()
    this.run()
  }

  private run = () => {
    const delta = this.clock.getDelta()
    const hasControlsUpdated = this.controls.update(delta)
    if (hasControlsUpdated) {
      this.render()
    }
    requestAnimationFrame(this.run)
  }

  private render = () => {
    this.renderer.render(this.scene, this.camera)
  }

  private setupWindowResizeHandler = () => {
    window.addEventListener('resize', this.onWindowResize)
    this.onWindowResize()
  }

  private onWindowResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.render()
  }
}

export { Drawing }
