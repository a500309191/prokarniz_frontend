import { POINT } from '@dxf/schemas/abstract/POINT.ts'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial'
import * as THREE from 'three'
import { context } from '@src/context/context.ts'

export class LINE {
  public A: POINT
  public B: POINT
  public angle: number
  public three: Line2

  constructor(A: POINT, B: POINT) {
    this.A = A
    this.B = B
    this.angle = this.getAngle(A, B)
    this.three = this.getThree()
  }

  private getThree = () => {
    const lineGeometry = new LineGeometry().setFromPoints([this.A.v, this.B.v])
    const lineMaterial = new LineMaterial({ color: new THREE.Color('green'), linewidth: 2 })
    return new Line2(lineGeometry, lineMaterial)
  }

  public addToScene = (color?: string) => {
    if (color) {
      this.three.material.color = new THREE.Color(color)
    }
    context.drawing.scene.add(this.three)
  }

  public getAngle(A: POINT, B: POINT) {
    const dx = B.v.x - A.v.x
    const dz = B.v.z - A.v.z

    const angleRad = Math.atan2(dz, dx)

    const rawAngle = angleRad * (180 / Math.PI)
    return ((rawAngle + 180) % 360 + 180) % 360 - 180
  }

  public getOffset(offset: number, dir: 'out' | 'in' = 'out') {
    const dirRatio = dir === 'out' ? 1 : -1
    const angle = (this.angle + 90 * dirRatio) * dirRatio
    const a = this.A.setPointAside(angle, offset)
    const b = this.B.setPointAside(angle, offset)
    return new LINE(a, b)
  }

  public intersectLine(line: LINE, ray = false) {
    const { A: l1A, B: l1B } = this
    const { A: l2A, B: l2B } = line

    const r = new POINT(l1B.v.x - l1A.v.x, l1B.v.z - l1A.v.z)
    const s = new POINT(l2B.v.x - l2A.v.x, l2B.v.z - l2A.v.z)

    const cross = (v1: POINT, v2: POINT) => v1.v.x * v2.v.z - v1.v.z * v2.v.x
    const qp = new POINT(l2A.v.x - l1A.v.x, l2A.v.z - l1A.v.z)

    const rxs = cross(r, s)
    const qpxr = cross(qp, r)

    // Параллельные или коллинеарные
    if (Math.abs(rxs) < 1e-10) return null

    const t = cross(qp, s) / rxs
    const u = qpxr / rxs

    if (ray) {
      if (t >= 0 && u >= 0) {
        return new POINT(l1A.v.x + t * r.v.x, l1A.v.z + t * r.v.z)
      }
    } else {
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
        return new POINT(l1A.v.x + t * r.v.x, l1A.v.z + t * r.v.z)
      }
    }

    return null
  }

}