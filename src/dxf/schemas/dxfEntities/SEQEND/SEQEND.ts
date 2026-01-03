import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { OptionalSEQEND } from '@dxf/schemas/dxfEntities/SEQEND/types'
import { typesMap } from '@dxf/utils/map'


export class SEQEND extends ROOT_ENTITY {
  private _optional: OptionalSEQEND = {}

  constructor(
    remType: RemEntityType,
    ownerHandle: string,
    optional?: OptionalSEQEND
  ) {
    super(
      EntityType.seqend,
      remType,
      optional?.layer ?? LayerName.default,
      {
        ownerHandle: ownerHandle,
        subclass: optional?.subclass ?? typesMap.circle.subclass,
      },
    )
    if (!optional) return
    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
  }

  public dxf() {
    return this.entityBodyWrap([])
  }
}