import { OptionalROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/types'

export interface OptionalLWPOLYLINE extends OptionalROOT_ENTITY {
  closed?: boolean
  width?: number
  threeColor?: string
}