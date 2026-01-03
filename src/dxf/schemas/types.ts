import { XData } from '@dxf/schemas/keys'
import { XGroupType } from '@dxf/BASE'


export interface OptionalROOT {
  ownerHandle?: string,
  handle?: string
  subclass?: string
  xData?: { [key in XData]?: string }
  xGroup?: {
    links: string[]
    xGroupType: XGroupType
  }
}

