import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { AssociationPoint, DIMENSIONProps } from '@dxf/schemas/dxfEntities/DIMENSION/types'
import { Point } from '@rem/entities/_sub/POINT'
import { Dimension } from '@dxf/schemas/dxfEntities/DIMENSION/keys'
import { Root } from '@dxf/schemas/keys'


export class DIMENSION extends ROOT_ENTITY {

  private _props: DIMENSIONProps

  private readonly _offsetPoint: Point
  private readonly _associationPoints: { start: AssociationPoint, end: AssociationPoint }

  get offsetPoint() { return this._offsetPoint }
  get associationPoints() { return this._associationPoints }

  constructor(props: DIMENSIONProps) {
    super(
      EntityType.dimension,
      RemEntityType.dimension,
      props.layer ?? LayerName.default,
    )
    this._props = props
    const { start, end } = props.line
    const startIndex = props.association.points.findIndex(vertex => vertex.x === start.x && vertex.y === start.y )
    const endIndex = props.association.points.findIndex(vertex => vertex.x === end.x && vertex.y === end.y )
    this._associationPoints = {
      start: { index: startIndex, point: props.line.start },
      end: { index: endIndex, point: props.line.end },
    }
    const scale = props.scale ?? 1
    const offsetLine = props.line.getOffset(props.offset / scale)
    this._offsetPoint = offsetLine.end
  }

  private bindPoints() {
    const { line, scale } = this._props
    return [
      this.setProp(Dimension.sX, this.toFloat(line.start.x, scale)),
      this.setProp(Dimension.sY, this.toFloat(line.start.y, scale)),
      this.setProp(Dimension.sZ, this.toFloat(0)),
      this.setProp(Dimension.eX, this.toFloat(line.end.x, scale)),
      this.setProp(Dimension.eY, this.toFloat(line.end.y, scale)),
      this.setProp(Dimension.eZ, this.toFloat(0)),
    ].filter(Boolean).join('\n')
  }

  public dxf() {
    return this.entityBodyWrap([
      this.offsetPoint.dxf3d(this._props.scale),
      this.setProp(Dimension.dimensionType, this.toNumber(33)),
      this.setProp(Dimension.attachmentPoint, this.toNumber(5)),
      this.setProp(Dimension.dimensionStyleName, 'rem_style'),
      this.setProp(Root.subclass, 'AcDbAlignedDimension'),
      this.bindPoints()
    ], true)
  }
}


