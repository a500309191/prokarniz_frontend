import { POINT } from '@dxf/schemas/abstract/POINT.ts'
import { LINE } from '@dxf/schemas/abstract/LINE.ts'
import { LWPOLYLINE } from '@dxf/schemas/dxfEntities/LWPOLYLINE/LWPOLYLINE.ts'

export class POLYGON {
  private _points: POINT[]
  private _outline: LWPOLYLINE
  get points() { return this._points }
  get outline() { return this._outline }

  constructor(points: POINT[]) {
    this._points = points
    this._outline = new LWPOLYLINE(points)
  }

  public containsPoint(
    point: POINT,
    inside: boolean = false,
    epsilon: number = 1e-9
  ): boolean {
    const px = point.v.x
    const pz = point.v.z

    const pts = this._points
    const n = pts.length

    if (n < 3) return false

    const pointOnSegment = (
      px: number, pz: number,
      x1: number, z1: number,
      x2: number, z2: number
    ): boolean => {
      const cross = (px - x1) * (z2 - z1) - (pz - z1) * (x2 - x1)
      if (Math.abs(cross) > epsilon) return false

      const dot =
        (px - x1) * (px - x2) +
        (pz - z1) * (pz - z2)

      return dot <= epsilon
    }

    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = pts[i].v.x
      const zi = pts[i].v.z
      const xj = pts[j].v.x
      const zj = pts[j].v.z

      if (
        Math.abs(px - xi) < epsilon &&
        Math.abs(pz - zi) < epsilon
      ) {
        return inside
      }

      if (pointOnSegment(px, pz, xi, zi, xj, zj)) {
        return inside
      }
    }

    let isInside = false

    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = pts[i].v.x
      const zi = pts[i].v.z
      const xj = pts[j].v.x
      const zj = pts[j].v.z

      const intersect =
        ((zi > pz) !== (zj > pz)) &&
        (px < (xj - xi) * (pz - zi) / (zj - zi) + xi)

      if (intersect) isInside = !isInside
    }

    return isInside
  }

  public containsLine = (line: LINE, strict: boolean = true) => {
    const A = this.containsPoint(line.A)
    const B = this.containsPoint(line.B)
    if (strict) {
      return A || B
    } else {
      return A && B
    }
  }
}

