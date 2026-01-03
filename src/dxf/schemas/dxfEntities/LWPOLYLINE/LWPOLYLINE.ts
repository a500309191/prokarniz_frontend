import { OptionalLWPOLYLINE } from '@dxf/schemas/dxfEntities/LWPOLYLINE/types'
import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { Lwpolyline } from '@dxf/schemas/dxfEntities/LWPOLYLINE/keys'
import { Geometry } from '@dxf/utils/keys/geometry'
import { LineWeight } from '@dxf/namespaces/lineWeight'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { LineType } from '@dxf/namespaces/lineType'
import { EntityRoot } from '@dxf/schemas/dxfEntities/_ROOT/keys'
import { POINT } from '@dxf/schemas/abstract/POINT.ts'
import { LINE } from '@dxf/schemas/abstract/LINE.ts'
import * as THREE from 'three'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { context } from '@src/context/context.ts'
import { POLYGON } from '@dxf/schemas/abstract/POLYGON.ts'


export class LWPOLYLINE extends ROOT_ENTITY {
  private _optional: OptionalLWPOLYLINE = {
    scale: 1,
    color: 256, // byLayer
    closed: true,
    width: 0.0,
    lineWeight: LineWeight.byLayer,
    lineTypeScale: 1,
    lineType: LineType.byLayer,
    xData: {},
  }
  private readonly _points: POINT[]
  private readonly _pointsNumber: number
  private readonly _lines: LINE[]
  private readonly _three: Line2

  get optional() { return this._optional }
  get points() { return this._points }
  get pointsNumber() { return this._pointsNumber }
  get lines() { return this._lines }
  get three() { return this._three }

  constructor(
    points: POINT[],
    optional?: OptionalLWPOLYLINE,
  ) {
    super(
      EntityType.lwpolyline,
      optional?.layer ?? LayerName.default,
      {
        ownerHandle: optional?.ownerHandle,
        objectVisibility: optional?.objectVisibility,
      },
    )
    try {
      if (points.length <= 1) {
        throw Error('there are no enough points to compose LWPOLYLINE')
      }
      this._points = points
      this._pointsNumber = points.length
      const lines: LINE[] = []
      points.forEach((point, index) => {
        const nextIndex = index + 1
        if (points.length === nextIndex) return
        const nextPoint = points[nextIndex]
        const line = new LINE(point, nextPoint)
        lines.push(line)
      })
      this._lines = lines

      this._three = this.getThree()

      if (!optional) return
      if (optional.xGroup) {
        const { links, xGroupType } = optional.xGroup
        this.setXGroup(links, xGroupType)
      }
      Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
    } catch (e: any) {
      console.error(e.message)
    }



  }

  private setPoints() {
    const body = this.points.map(this.setVertex)
    return body.join('\n')
  }

  private setVertex = (point: POINT) => {
    const body = [
      this.setProp(Geometry.x, this.toFloat(point.v.x, this._optional.scale)),
      this.setProp(Geometry.y, this.toFloat(point.v.y, this._optional.scale)),
    ]
    return body.join('\n')
  }

  private getThree = () => {
    const lineGeometry = new LineGeometry().setFromPoints(this.points.map(p => p.v))
    const lineMaterial = new LineMaterial({ color: new THREE.Color('green'), linewidth: 2 })
    return new Line2(lineGeometry, lineMaterial)
  }

  public addToScene = (color?: string) => {
    if (color) {
      this.three.material.color = new THREE.Color(color)
    }
    context.drawing.scene.add(this.three)
  }

  public dxf() {
    return this.entityBodyWrap([
      this.setProp(Lwpolyline.pointsNumber, this.toNumber(this.pointsNumber)),
      this.setProp(Lwpolyline.closed, this.toBoolean(this.optional.closed)),
      this.setProp(Lwpolyline.width, this.toFloat(this.optional.width, this.optional.scale)),
      this.setProp(EntityRoot.lineType, this.optional.lineType),
      this.setProp(EntityRoot.color, this.toNumber(this.optional.color)),
      this.setProp(EntityRoot.lineTypeScale, this.toFloat(this.optional.lineTypeScale)),
      this.setProp(EntityRoot.lineWeight, this.toNumber(this.optional.lineWeight)),
      this.setPoints(),
      this.setXData(this.optional.xData),
    ],
      true,
      this.optional.transparency
    )
  }

  public zoomTo = () => {
    const sphere = this.three.geometry.boundingSphere
    if (!sphere) return
    context.drawing.controls.fitToSphere(sphere, true)
  }

  public setOffset = (distance: number) => {
    const offsetLines: LINE[] = []
    const polygons: POLYGON[] = []
    const bigPolygonPoints: POINT[] = []
    this.lines.forEach((line, index) => {
      const angle = 90 + line.angle
      const A = line.A.setPointAside(angle, distance)
      const B = line.B.setPointAside(angle, distance)

      const outerPoints: POINT[] = []
      const innerPoints: POINT[] = []
      outerPoints.push(line.A)
      innerPoints.push(A)
      outerPoints.push(line.B)
      innerPoints.push(B)
      const outline = [...outerPoints, ...innerPoints.reverse(), outerPoints[0]]
      const polygon = new POLYGON(outline)
      polygons.push(polygon)

      const offsetLine = new LINE(A, B)
      offsetLines.push(offsetLine)

      bigPolygonPoints.push(line.A)
      if (index + 1 === this.lines.length) {
        bigPolygonPoints.push(line.B)
      }
    })

    // SHOW POLYGONS!
    // polygons.forEach(p => p.outline.addToScene('blue'))

    const firstLine = this.lines[0]
    const firstPoint = firstLine.A
    const lastLine = this.lines.at(-1)
    const lastPoint = lastLine.B
    const dist = 99
    const perpA = new LINE(
      firstPoint.setPointAside(-90 + firstLine.angle, dist),
      firstPoint.setPointAside(90 + firstLine.angle, dist)
    )
    const perpB = new LINE(
      lastPoint.setPointAside(-90 + lastLine.angle, dist),
      lastPoint.setPointAside(90 + lastLine.angle, dist)
    )
    const closingPoint = perpA.intersectLine(perpB)


    const extendedA = firstPoint.setPointAside(firstLine.angle, dist)
    const oppositeExtendedA = firstPoint.setPointAside(firstLine.angle, -dist)
    const extendedFirstLine = new LINE(oppositeExtendedA, extendedA)
    const crossA = perpB.intersectLine(extendedFirstLine)

    const extendedB = lastPoint.setPointAside(lastLine.angle, dist)
    const oppositeExtendedB = lastPoint.setPointAside(lastLine.angle, -dist)
    const extendedLastLine = new LINE(oppositeExtendedB, extendedB)
    const crossB = perpA.intersectLine(extendedLastLine)

    if (crossB) {
      bigPolygonPoints.push(crossB)
    }
    if (closingPoint) {
      bigPolygonPoints.push(closingPoint)
    }
    if (crossA) {
      bigPolygonPoints.push(crossA)
    }

    bigPolygonPoints.push(firstPoint)
    const bigPolygon = new POLYGON(bigPolygonPoints)
    // bigPolygon.outline.addToScene('blue')


    const points: POINT[] = []
    // ADD FIRST POINT
    points.push(offsetLines[0].A)
    // ADD ALL POINTS
    offsetLines.forEach(line => {
      offsetLines.forEach(currentLine => {
        const intersectPoint = line.intersectLine(currentLine)
        if (!intersectPoint) return
        points.push(intersectPoint)
      })
    })
    // ADD LAST POINT
    points.push(offsetLines.at(-1).B)

    const filteredPoints: POINT[] = []
    points.forEach(point => {
      let ok = true
      polygons.forEach(polygon => {
        if (polygon.containsPoint(point) || !bigPolygon.containsPoint(point, true)) {
        // if (polygon.containsPoint(point)) {
          ok = false
        }
      })
      if (ok) {
        filteredPoints.push(point)
      }
    })

    // if (filteredPoints.length > 1) {
    //   filteredPoints.forEach(p => p.addToScene())
    // }
    if (filteredPoints.length <= 1) return
    const lwpolyline = new LWPOLYLINE(filteredPoints)
    lwpolyline.addToScene()
  }
}


