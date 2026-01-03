import { ROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/ROOT_ENTITY'
import { RemEntityType } from '@rem/remEntitiesMap'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { LineWeight } from '@dxf/namespaces/lineWeight'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { Color } from '@dxf/namespaces/color'
import { OptionalARC } from '@dxf/schemas/dxfEntities/ARC/types'


export class TEXT extends ROOT_ENTITY {
  private _optional: OptionalARC = {
    scale: 1,
    color: Color.byLayer,
    lineWeight: LineWeight.byLayer,
    xData: {},
  }
  private readonly _test: any

  get optional() { return this._optional }
  get test() { return this._test }


  constructor(
    remType: RemEntityType,

    optional: OptionalARC,
  ) {
    super(
      EntityType.lwpolyline,
      remType,
      optional?.layer ?? LayerName.default,
      {
        subclass: optional.subclass,
        ownerHandle: optional.ownerHandle
      },
    )

    Object.entries(optional).forEach(([key, value]) => { this._optional[key] = value })
  }

  public dxf() {
    return this.entityBodyWrap([
    ].filter(Boolean))
  }
}


