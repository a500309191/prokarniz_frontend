import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { AttributeFlags, OptionalATTDEF } from '@dxf/schemas/dxfEntities/ATTDEF/types'
import { Point } from '@rem/entities/_sub/POINT'
import { Vertex2 } from '@dxf/utils/types'
import { Attdef } from '@dxf/schemas/dxfEntities/ATTDEF/keys'
import { Text } from '@dxf/schemas/dxfEntities/TEXT/keys'
import { Root } from '@dxf/schemas/keys'
import { typesMap } from '@dxf/utils/map'


export class ATTDEF extends ROOT_ENTITY {
  private _optional: OptionalATTDEF = {
    subclass: EntityType.text,
  }
  private readonly _position: Vertex2
  private readonly _tag: string
  private readonly _prompt: string
  private readonly _defaultValue: string | number
  private readonly _textHeight: number
  private readonly _attributeFlags: AttributeFlags

  get optional() { return this._optional }
  get position() { return this._position }
  get tag() { return this._tag }
  get prompt() { return this._prompt }
  get defaultValue() { return this._defaultValue }
  get textHeight() { return this._textHeight }
  get attributeFlags() { return this._attributeFlags }


  constructor(
    remType: RemEntityType,
    position: Vertex2,
    tag: string,
    prompt: string,
    defaultValue: string | number,
    textHeight: number,
    attributeFlags: AttributeFlags,
    optional: OptionalATTDEF,
  ) {
    super(
      EntityType.attdef,
      remType,
      optional?.layer ?? LayerName.default,
      {
        subclass: optional?.subclass ?? typesMap.text.subclass,
        ownerHandle: optional.ownerHandle
      },
    )
    this._position = position
    this._tag = tag
    this._prompt = prompt.length ? prompt : String(defaultValue).split('=')[0] + '='
    this._defaultValue = defaultValue
    this._textHeight = textHeight
    this._attributeFlags = attributeFlags
    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
  }

  public dxf() {
    return this.entityBodyWrap([
      new Point(this.position).dxf3d(),
      this.setProp(Text.textHeight, this.toNumber(this.textHeight)),
      this.setProp(Attdef.defaultValue, String(this.defaultValue)),

      this.setProp(Root.subclass, typesMap.attdef.subclass),
      this.setProp(Attdef.promptString, this.prompt),
      this.setProp(Attdef.tagString, this.tag),
      this.setProp(Text.attributeFlags, this.attributeFlags),

      // TODO handle all of the rest optional keys

      this.setXData(this.optional.xData),
    ])
  }
}


