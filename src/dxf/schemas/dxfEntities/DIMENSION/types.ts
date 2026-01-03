import { OptionalROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { LWPOLYLINE } from '@dxf/schemas/dxfEntities/LWPOLYLINE/LWPOLYLINE'
import { Line } from '@rem/entities/_sub/LINE'
import {Point} from "@rem/entities/_sub/POINT";

export interface DIMENSIONProps extends OptionalROOT_ENTITY {
  association: LWPOLYLINE,
  offset?: number,
  line: Line
  scale?: number
}

export type AssociationPoint = { point: Point, index: number }