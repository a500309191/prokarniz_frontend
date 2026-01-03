import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { Vertex2 } from '@dxf/utils/types'
import { LineWeight } from '@dxf/namespaces/lineWeight'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { Color } from '@dxf/namespaces/color'
import { EntityRoot } from '@dxf/schemas/dxfEntities/_ROOT/keys'
import { OptionalARC } from '@dxf/schemas/dxfEntities/ARC/types'
import { Root } from '@dxf/schemas/keys'
import { Point } from '@rem/entities/_sub/POINT'
import { Arc } from '@dxf/schemas/dxfEntities/ARC/keys'
import { Circle } from '@dxf/schemas/dxfEntities/CIRCLE/keys'
import { LineType } from '@dxf/namespaces/lineType'
import { typesMap } from '@dxf/utils/map'


export class ARC extends ROOT_ENTITY {
  private _optional: OptionalARC = {
    scale: 1,
    color: Color.byLayer,
    lineWeight: LineWeight.byLayer,
    lineTypeScale: 1,
    lineType: LineType.byLayer,
    xData: {},
    subclass: EntityType.circle,
  }
  private readonly _position: Vertex2
  private readonly _radius: number
  private readonly _startAngle: number
  private readonly _endAngle: number

  get optional() { return this._optional }
  get position() { return this._position }
  get radius() { return this._radius }
  get startAngle() { return this._startAngle }
  get endAngle() { return this._endAngle }

  constructor(
    remType: RemEntityType,
    position: Vertex2,
    radius: number,
    startAngle: number,
    endAngle: number,
    optional?: OptionalARC,
  ) {
    super(
      EntityType.arc,
      remType,
      optional?.layer ?? LayerName.default,
      {
        ownerHandle: optional?.ownerHandle,
        subclass: optional?.subclass ?? typesMap.circle.subclass,
      },
    )
    this._position = position
    this._radius = radius
    this._startAngle = startAngle
    this._endAngle = endAngle
    if (!optional) return
    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
  }

  public dxf() {
    return this.entityBodyWrap([
      /// ...
      this.setProp(EntityRoot.lineType, this.optional.lineType),
      this.setProp(EntityRoot.color, this.toNumber(this.optional.color)),
      this.setProp(EntityRoot.lineTypeScale, this.toFloat(this.optional.lineTypeScale)),
      this.setProp(EntityRoot.lineWeight, this.toNumber(this.optional.lineWeight)),

      new Point(this.position).dxf3d(),
      this.setProp(Circle.radius, this.toFloat(this.radius)),

      this.setProp(Root.subclass, typesMap.arc.subclass),
      this.setProp(Arc.startAngle, this.toFloat(this.startAngle)),
      this.setProp(Arc.endAngle, this.toFloat(this.endAngle)),

      this.setXData(this.optional.xData),
    ])
  }
}


