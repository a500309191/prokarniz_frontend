import * as THREE from 'three'
import { context } from '@src/context/context.ts'

export class POINT {
  public v: THREE.Vector3
  public three: THREE.Mesh<THREE.SphereGeometry, THREE.MeshMatcapMaterial>
  constructor(x: number, y: number) {
    this.v = new THREE.Vector3(x, 0, y)
    this.three = this.getThree()
  }

  public setPointAside(angle: number, distance: number) {
    // from west line, increasing by clockwise
    const angleRad = angle * (Math.PI / 180)

    const deltaX = distance * Math.cos(angleRad)
    const deltaY = distance * Math.sin(angleRad)

    const x = this.v.x + deltaX
    const z = this.v.z + deltaY

    return new POINT(x, z)
  }

  public distanceTo(point: POINT) {
    return Math.sqrt((point.v.x - this.v.x) ** 2 + (point.v.z - this.v.z) ** 2)
  }

  private getThree = () => {
    const g = new THREE.SphereGeometry(0.025, 8, 8)
    const m = new THREE.MeshMatcapMaterial({ color: 'red' })
    const mesh = new THREE.Mesh(g, m)
    mesh.position.copy(this.v)
    return mesh
  }

  public addToScene = (color?: string) => {
    if (color) {
      this.three.material.color = new THREE.Color(color)
    }
    context.drawing.scene.add(this.three)
  }
}
