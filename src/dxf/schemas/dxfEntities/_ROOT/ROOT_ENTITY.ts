import { ROOT } from '@dxf/schemas/ROOT'
import { DefaultSubclass, Section } from '@dxf/utils/map'
import { EntityType, OptionalROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { EntityRoot } from '@dxf/schemas/dxfEntities/_ROOT/keys'
import { Root } from '@dxf/schemas/keys'

export class ROOT_ENTITY extends ROOT {
  private readonly _layer: string
  private readonly _objectVisibility: boolean

  get layer () { return this._layer }
  get objectVisibility () { return this._objectVisibility }

  constructor(
    type: EntityType,
    layer: string,
    optional: OptionalROOT_ENTITY = {},
  ) {
    super(
      Section.ENTITIES,
      type,
      DefaultSubclass.entity,
      {
        handle: optional.handle,
        ownerHandle: optional.ownerHandle,
        subclass: optional.subclass,
      },
    )
    this._layer = layer
    this._objectVisibility = optional.objectVisibility === undefined ? true : optional.objectVisibility
  }

  private entityRoot(xGroupShift: boolean, transparency?: number) {
    return this.rootBodyWrap(
      [
        this.setProp(Root.layer, this.layer),
        this.setProp(EntityRoot.objectVisibility, this.toBoolean(!this.objectVisibility)),
        xGroupShift ? null : this.xGroup,
      ],
      xGroupShift,
      transparency,
    )
  }

  public entityBodyWrap(props: string[], xGroupShift: boolean = false, transparency?: number) {
    return [
      this.entityRoot(xGroupShift, transparency),
      ...props.filter(Boolean)
    ].join('\n')
  }
}
