import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { Vertex2 } from '@dxf/utils/types'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { OptionalINSERT } from '@dxf/schemas/dxfEntities/INSERT/types'
import { Point } from '@rem/entities/_sub/POINT'
import { Insert } from '@dxf/schemas/dxfEntities/INSERT/keys'
import { Geometry } from '@dxf/utils/keys/geometry'
import { XGroupType } from '@dxf/BASE'
import { Root } from '@dxf/schemas/keys'
import { ATTRIB } from '@dxf/schemas/dxfEntities/ATTRIB/ATTRIB'
import { typesMap } from '@dxf/utils/map'
import { handleGenerator } from '@dxf/utils/HandleGenerator'


export class INSERT extends ROOT_ENTITY {
  private _optional: OptionalINSERT = { }
  private readonly _blockName: string
  private readonly _rootDictionaryHandle: string
  private readonly _attribFollowFlag: boolean
  private readonly _position: Vertex2
  private readonly _rotationAngle: number
  private readonly _scale: Vertex2
  // private readonly _attribs: ATTRIB[]

  get optional() { return this._optional }
  get blockName() { return this._blockName }
  get rootDictionaryHandle() { return this._rootDictionaryHandle }
  get attribFollowFlag() { return this._attribFollowFlag }
  get position() { return this._position }
  get rotationAngle() { return this._rotationAngle }
  get scale() { return this._scale }
  // get attribs() { return this._attribs }


  constructor(
    remType: RemEntityType,
    blockName: string,
    rootDictionaryHandle: string,
    attribFollowFlag: boolean,
    position: Vertex2,
    rotationAngle: number,
    scale: Vertex2,
    // attribs: ATTRIB[],
    optional?: OptionalINSERT,
  ) {
    super(
      EntityType.insert,
      remType,
      optional?.layer ?? LayerName.default,
      {
        handle: optional?.handle,
        ownerHandle: optional?.ownerHandle,
        subclass: optional?.subclass ?? typesMap.insert.subclass,
      },
    )
    this._blockName = blockName
    this._attribFollowFlag = attribFollowFlag
    this._position = position
    this._rotationAngle = rotationAngle
    this._scale = scale
    // this._attribs = attribs
    this.setXGroup([rootDictionaryHandle], XGroupType.ACAD_XDICTIONARY)
    if (!optional) return
    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
  }

  public dxf() {
    return this.entityBodyWrap(
      [
        this.setProp(Insert.attribFollowFlag, this.toBoolean(this.attribFollowFlag)),
        this.setProp(Insert.blockName, this.blockName),
        new Point(this.position).dxf3d(),
        this.setProp(Geometry.scaleX, this.toFloat(this.scale.x)),
        this.setProp(Geometry.scaleY, this.toFloat(this.scale.y)),
        this.setProp(Geometry.rotationAngle, this.toFloat(this.rotationAngle)),
      ],
      true,
    )
  }

  public SEQEND() {
    return [
      this.setProp(Root.class, typesMap.seqend.class),
      this.setProp(Root.handle, handleGenerator.getHandle(EntityType.seqend)),
      this.setProp(Root.ownerHandle, this.handle),
      this.setProp(Root.subclass, typesMap.seqend.subclass),
      this.setProp(Root.layer, this.layer),
    ].filter(Boolean).join('\n')
  }
}