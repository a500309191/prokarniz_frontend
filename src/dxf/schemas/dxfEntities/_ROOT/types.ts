import { LineWeight } from '@dxf/namespaces/lineWeight'
import { LayerName } from '@dxf/namespaces/custom/layerName'
import { LineType } from '@dxf/namespaces/lineType'
import { OptionalROOT } from '@dxf/schemas/types'


export interface OptionalROOT_ENTITY extends OptionalROOT {
  objectVisibility?: boolean
  lineTypeScale?: number
  ownerHandle?: string
  lineWeight?: LineWeight
  lineType?: LineType
  layer?: LayerName
  scale?: number
  color?: number
  transparency?: number

}

export enum EntityType {
  lwpolyline = 'lwpolyline',
  circle = 'circle',
  arc = 'arc',
  hatch = 'hatch',
  attdef = 'attdef',
  attrib = 'attrib',
  text = 'text',
  insert = 'insert',
  seqend = 'seqend',
  dimension = 'dimension',
}

