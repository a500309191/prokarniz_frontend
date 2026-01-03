import { Vertex2 } from '@dxf/utils/types'
import { OptionalROOT_ENTITY } from '@dxf/schemas/dxfEntities/_ROOT/types'
import { Color } from '@dxf/namespaces/color'
import {Hatch} from "@dxf/schemas/dxfEntities/HATCH/keys";


export type Edge = {
  start: Vertex2
  end: Vertex2
}

export type PatternProperties = {
  color24?: string
  transparency?: number

  hatchPatternAngle?: number
  hatchPatternScale?: number
  hatchPatternDouble?: number

  indentPointsNumber: number
  patternBaseX: number
  patternBaseY: number

  solidFillFlag: boolean
  hatchPatternName: string
  patternLineDescriptions?: PatternLineDescription[]
  patternGradientDescriptions?: PatternGradientDescription
}

export type PatternLineDescription = {
  patternLineAngle: number
  patternLineBasePointX: number
  patternLineBasePointY: number
  patternLineOffsetX: number
  patternLineOffsetY: number
  dashLengths: number[]
}

export type PatternGradientDescription = {
  gradientIndicator: number
  colorGradient: number
  numberOfColors: number
  hatchRotationAngle: number
  gradientDefinition: number
  colorTint: number
  reserved: number
  gradientType: string // any string; example: 'SOLID' / 'AAA' / '...'


}

export interface OptionalHATCH extends OptionalROOT_ENTITY {}