import { OptionalROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { HorizontalJustification, VerticalJustification } from '@dxf/schemas/dxfEntities/TEXT/types'

export interface OptionalATTDEF extends OptionalROOT_ENTITY {
  horizontalJustification?: HorizontalJustification
  verticalJustification?: VerticalJustification
}



// 70
// MText flag:
// 2 = multiline attribute
// 4 = constant multiline attribute definition
//
// 70
// isReallyLocked flag:
// 0 = unlocked
// 1 = locked

// TODO check is default exists
export enum AttributeFlags {
  default = '0',
  invisible = '1',
  constant = '2',
  verification = '4',
  preset = '8',
}