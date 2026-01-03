import { OptionalROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { DrawingDirection, HorizontalJustification, VerticalJustification } from '@dxf/schemas/dxfEntities/TEXT/types'

export interface OptionalATTRIB extends OptionalROOT_ENTITY {
  horizontalJustification?: HorizontalJustification
  verticalJustification?: VerticalJustification
  lockPositionFlag?: boolean
  duplicateRecordCloningFlag?: boolean
  isReallyLockedFlag?: boolean
  drawingDirection?: DrawingDirection
}
