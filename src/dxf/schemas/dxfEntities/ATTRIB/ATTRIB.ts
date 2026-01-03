import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { OptionalATTRIB } from '@dxf/schemas/dxfEntities/ATTRIB/types'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { Point } from '@rem/entities/_sub/POINT'
import { Vertex2 } from '@dxf/utils/types'
import { Attrib } from '@dxf/schemas/dxfEntities/ATTRIB/keys'
import { Text } from '@dxf/schemas/dxfEntities/TEXT/keys'
import { Root } from '@dxf/schemas/keys'
import { Attdef } from '@dxf/schemas/dxfEntities/ATTDEF/keys'
import { typesMap } from '@dxf/utils/map'


export class ATTRIB extends ROOT_ENTITY {
  private _optional: OptionalATTRIB = {
    subclass: EntityType.text,
    horizontalJustification: 1,
    verticalJustification: 2,
    lockPositionFlag: true,
    duplicateRecordCloningFlag: false,
    isReallyLockedFlag: false,
    drawingDirection: 1,
  }
  private readonly _tag: string
  private readonly _defaultValue: number | string
  private readonly _position: Vertex2
  private readonly _rotationAngle: number
  private readonly _textHeight: number

  get tag() { return this._tag }
  get defaultValue() { return this._defaultValue }
  get position() { return this._position }
  get rotationAngle() { return this._rotationAngle }
  get textHeight() { return this._textHeight }
  get optional() { return this._optional }

  constructor(
    remType: RemEntityType,
    tag: string,
    defaultValue: string | number,
    position: Vertex2,
    rotationAngle: number,
    textHeight: number,
    optional?: OptionalATTRIB,
  ) {
    super(
      EntityType.attrib,
      remType,
      optional?.layer ?? LayerName.default,
      {
        ownerHandle: optional?.ownerHandle,
        subclass: typesMap.text.subclass
      },
    )
    this._tag = tag
    this._defaultValue = defaultValue
    this._position = position
    this._rotationAngle = rotationAngle
    this._textHeight = textHeight
    if (!optional) return
    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
  }

  public dxf() {
    return this.entityBodyWrap([
      new Point().dxf3d(),
      this.setProp(Text.textHeight, this.toFloat(this.textHeight)),
      this.setProp(Attdef.defaultValue, String(this.defaultValue)),
      this.setProp(Text.textRotation, this.toFloat(this.rotationAngle)),
      this.setProp(Text.drawingDirection, this.toNumber(this.optional.drawingDirection)),
      this.setProp(Text.alignmentX, this.toFloat(this.position.x)),
      this.setProp(Text.alignmentY, this.toFloat(this.position.y)),
      this.setProp(Text.alignmentZ, this.toFloat(0)),

      this.setProp(Root.subclass, typesMap.attrib.subclass),
      this.setProp(Attrib.duplicateRecordCloningFlag, this.toBoolean(this.optional.duplicateRecordCloningFlag)),
      this.setProp(Attdef.tagString, this.tag),
      this.setProp(Text.isReallyLockedFlag, this.toBoolean(this.optional.isReallyLockedFlag)),
      this.setProp(Text.horizontalTextJustification, this.toNumber(this.optional.horizontalJustification)),
      this.setProp(Attdef.verticalJustification, this.toNumber(this.optional.verticalJustification)),
      this.setProp(Attrib.lockPositionFlag, this.toBoolean(this.optional.lockPositionFlag)),
    ])
  }
}


