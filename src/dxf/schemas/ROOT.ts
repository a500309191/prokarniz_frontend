import { CONSTANT } from '@dxf/utils/constants'
import { handleGenerator } from '@dxf/utils/HandleGenerator'
import { DefaultSubclass, Section, typesMap } from '@dxf/utils/map'
import { SuperType } from '@dxf/utils/types'
import { Root } from '@dxf/schemas/keys'
import { OptionalROOT } from '@dxf/schemas/types'
import { BASE } from '@dxf/BASE'
import { XData } from '@dxf/schemas/keys'


export class ROOT extends BASE {
  private readonly _type: SuperType
  private readonly _section: Section
  private readonly _handle: string
  private readonly _ownerHandle: string
  private readonly _class: string
  private readonly _subclass: string
  private readonly _defaultSubclass: string

  get type () { return this._type }
  get section () { return this._section }
  get handle () { return this._handle }
  get ownerHandle () { return this._ownerHandle }
  get class () { return this._class }
  get subclass () { return this._subclass }
  get defaultSubclass () { return this._defaultSubclass }

  constructor(
    section: Section,
    type: SuperType,
    defaultSubclass: DefaultSubclass,
    optional?: OptionalROOT,
  ) {
    super()
    this._section = section
    this._type = type
    this._defaultSubclass = defaultSubclass
    if (!typesMap[type]) return
    this._subclass = optional?.subclass ?? typesMap[type].subclass
    this._class = typesMap[type].class
    this._handle = optional?.handle ?? handleGenerator.getHandle(type)
    this._ownerHandle = optional?.ownerHandle ?? CONSTANT.modelSpace
  }

  public rootBodyWrap (props: string[], xGroupShift: boolean = false, transparency?: number) {
    return [
      ...this.root(xGroupShift, transparency),
      ...props.filter(Boolean)
    ].join('\n')
  }

  public root(xGroupShift: boolean, transparency?: number) {
    return [
      this.setProp(Root.class, this.class),
      this.setProp(Root.handle, this.handle),
      xGroupShift ? this.xGroup : null,
      this.setProp(Root.ownerHandle, this.ownerHandle),
      this.setProp(Root.subclass, this.defaultSubclass),
      this.setProp(Root.transparency, this.toTransparency(transparency)),
      this.setProp(Root.subclass, this.subclass),
    ].filter(Boolean)
  }

  public setXData = (xData: { [key in XData]?: string } | undefined) => {
    if (xData) {
      if (!xData[XData.dbHandle]) {
        xData[XData.dbHandle] = this.ownerHandle
      }
      return Object.values(XData)
        .filter(key => xData[key])
        .map(key => this.setProp(key, xData[key]))
        .join('\n')
    }
    return ''
  }
}
