import { RemEntityType } from '@rem/remEntitiesMap'
import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { LWPOLYLINE } from '@dxf/schemas/dxfEntities/LWPOLYLINE/LWPOLYLINE'
import { Edge, OptionalHATCH, PatternLineDescription, PatternProperties } from '@dxf/schemas/dxfEntities/HATCH/types'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { Geometry } from '@dxf/utils/keys/geometry'
import { Hatch } from '@dxf/schemas/dxfEntities/HATCH/keys'
import { Root } from '@dxf/schemas/keys'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { LineWeight } from '@dxf/namespaces/lineWeight'
import { Color } from '@dxf/namespaces/color'
import { EntityRoot } from '@dxf/schemas/dxfEntities/_ROOT/keys'
import { XGroupType } from '@dxf/BASE'


export class HATCH extends ROOT_ENTITY {
  private _optional: OptionalHATCH = {
    scale: 1,
    color: Color.byLayer,
    lineWeight: LineWeight.default
  }

  private readonly _boundary: LWPOLYLINE
  private readonly _patternProperties: PatternProperties
  private readonly _edges: Edge[] = []

  get boundary() { return this._boundary }
  get patternProperties() { return this._patternProperties }
  get edges() { return this._edges }


  constructor(
    remType: RemEntityType,
    boundary: LWPOLYLINE,
    patternProperties: PatternProperties,
    optional?: OptionalHATCH,
  ) {
    super(
      EntityType.hatch,
      remType,
      optional?.layer ?? LayerName.default,
      { ownerHandle: optional.ownerHandle },
    )
    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
    this._boundary = boundary
    this._boundary.setXGroup([this.handle], XGroupType.ACAD_REACTORS)
    this._patternProperties = patternProperties
    this.getEdges(this._boundary)
  }

  public getEdges(boundary: LWPOLYLINE) {
    boundary.points.forEach((start, index) => {
      const nextIndex = index + 1 === boundary.points.length ? 0 : index + 1
      const end = boundary.points[nextIndex]
      this._edges.push({ start, end })
    })
  }

  private setEdge(edge: Edge) {
    const { scale } = this._optional
    return [
      this.setProp(Hatch.edgeType, this.toNumber(1)),
      this.setProp(Geometry.x, this.toFloat(edge.start.x, scale)),
      this.setProp(Geometry.y, this.toFloat(edge.start.y, scale)),
      this.setProp(Geometry.endX, this.toFloat(edge.end.x, scale)),
      this.setProp(Geometry.endY, this.toFloat(edge.end.y, scale))
    ].filter(Boolean).join('\n')
  }

  private setEdges() {
    return this._edges.map(edge => this.setEdge(edge)).join('\n')
  }

  private setCoordinates() {
    const { scale } = this._optional
    return [
      this.setProp(Geometry.x, this.toFloat(0, scale)),
      this.setProp(Geometry.y, this.toFloat(0, scale)),
      this.setProp(Geometry.z, this.toFloat(0, scale)),
    ].filter(Boolean).join('\n')
  }

  private setNormals() {
    return [
      this.setProp(Geometry.normalX, this.toFloat(0)),
      this.setProp(Geometry.normalY, this.toFloat(0)),
      this.setProp(Geometry.normalZ, this.toFloat(1)),
    ].filter(Boolean).join('\n')
  }

  private describePatternLines = () => {
    const { patternLineDescriptions } = this._patternProperties
    if (!patternLineDescriptions) return ''
    const lines = patternLineDescriptions.map(this.describePatternLine)
    return [
      this.setProp(Hatch.patternLineNumber, this.toNumber(patternLineDescriptions.length)),
      ...lines
    ].filter(Boolean).join('\n')
  }

  private describePatternGradient = () => {
    const pgd = this._patternProperties.patternGradientDescriptions
    if (!pgd) return ''
    return [
      this.setProp(Hatch.gradientIndicator, this.toNumber(pgd.gradientIndicator)),
      this.setProp(Hatch.reserved, this.toNumber(pgd.reserved)),
      this.setProp(Hatch.hatchRotationAngle, this.toFloat(pgd.hatchRotationAngle)),
      this.setProp(Hatch.gradientDefinition, this.toFloat(pgd.gradientDefinition)),
      this.setProp(Hatch.colorGradient, this.toNumber(pgd.colorGradient)),
      this.setProp(Hatch.colorTint, this.toFloat(pgd.colorTint)),
      this.setProp(Hatch.numberOfColors, this.toNumber(pgd.numberOfColors)),
      this.setProp(Hatch.gradientType, pgd.gradientType),
    ].filter(Boolean).join('\n')
  }

  private describePatternLine = (line: PatternLineDescription) => {
    const scale = this.patternProperties.hatchPatternScale

    const dashLengths = line.dashLengths.map(dashLength => {
      return this.setProp(Hatch.dashLength, this.toFloat(dashLength  * scale))
    }).filter(Boolean).join('\n')

    const patternLineBasePointX = this.toFloat(line.patternLineBasePointX * scale)
    const patternLineBasePointY = this.toFloat(line.patternLineBasePointY * scale)
    const patternLineOffsetX = this.toFloat(line.patternLineOffsetX * scale)
    const patternLineOffsetY = this.toFloat(line.patternLineOffsetY * scale)

    return [
      this.setProp(Hatch.patternLineAngle, this.toFloat(line.patternLineAngle)),
      this.setProp(Hatch.patternLineBasePointX, patternLineBasePointX),
      this.setProp(Hatch.patternLineBasePointY, patternLineBasePointY),
      this.setProp(Hatch.patternLineOffsetX, patternLineOffsetX),
      this.setProp(Hatch.patternLineOffsetY, patternLineOffsetY),
      this.setProp(Hatch.numberOfDashLengthItems, this.toNumber(line.dashLengths.length)),
      dashLengths
    ]
      .filter(Boolean)
      .join('\n')
  }

  public dxf() {
    return this.entityBodyWrap([
      // this.setProp(EntityRoot.color, this.toNumber(this.patternProperties.color)), // 62 ...
      this.setProp(EntityRoot.color24, this.toTrueColor(this.patternProperties.color24)), // 420

      this.setProp(EntityRoot.lineWeight, this.toNumber(this._optional.lineWeight)),

      this.setCoordinates(),
      this.setNormals(),

      this.setProp(Hatch.patternName, this.patternProperties.hatchPatternName),
      this.setProp(Hatch.solidFillFlag, this.toBoolean(this.patternProperties.solidFillFlag)),
      this.setProp(Hatch.default, this.toNumber(1)),
      this.setProp(Hatch.boundariesNumber, this.toNumber(1)),
      this.setProp(Hatch.boundaryPathTypeFlag, this.toNumber(1)),
      this.setProp(Hatch.edgeNumber, this.toNumber(this.edges.length)),

      this.setEdges(),

      this.setProp(Hatch.numberOfSourceBoundaryObjects, this.toNumber(1)),
      this.setProp(Root.ownerHandle, this.boundary.handle),
      this.setProp(Hatch.boundaryType, this.toNumber(1)),
      this.setProp(Hatch.hatchPatternType, this.toNumber(1)),

      this.setProp(Hatch.hatchPatternAngle, this.toFloat(this.patternProperties.hatchPatternAngle)),
      this.setProp(Hatch.hatchPatternScale, this.toFloat(this.patternProperties.hatchPatternScale)),
      this.setProp(Hatch.hatchPatternDouble,this.toNumber(this.patternProperties.hatchPatternDouble)),

      this.describePatternLines(),

      this.setProp(Hatch.indentPointsNumber, this.toNumber(this.patternProperties.indentPointsNumber)),
      this.setProp(Hatch.patternBaseX, this.toFloat(this.patternProperties.patternBaseX)),
      this.setProp(Hatch.patternBaseY, this.toFloat(this.patternProperties.patternBaseY)),

      this.describePatternGradient(),
    ],
      false,
      this.patternProperties.transparency
    )
  }
}