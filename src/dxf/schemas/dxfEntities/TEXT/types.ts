export interface TextAttributes {
  height: number

  rotation?: number // 1
  styleName?: string // STANDARD
  relativeXFactor?: number // 1
  obliqueAngle: number // 0
  textGenerationFlags?: number // 0
  alignmentX?: number // Used only when 72 or 73 ≠ 0
  alignmentY?: number // Used only when 72 or 73 ≠ 0
  alignmentZ?: number // Used only when 72 or 73 ≠ 0
  extrusionDirectionX?: number // 0
  extrusionDirectionY?: number // 0
  extrusionDirectionZ?: number // 0
  horizontalTextJustificationType?: number // 0
  verticalTextJustificationType?: number // 0
}

export type HorizontalJustification = 0 | 1 | 2 | 4 | 5
export type VerticalJustification = 0 | 1 | 2 | 3
export type DrawingDirection = 1 | 3 | 5


// 71 Text generation flags (optional, default = 0)
// Bit flags:
//   2 = Text is mirrored horizontally
//   4 = Text is mirrored vertically
// Example: 6 = 2 + 4 = text is both mirrored and flipped

// 72 Horizontal text justification type (optional, default = 0)
// Horizontal alignment types:
//   0 = Left aligned
//   1 = Center aligned
//   2 = Right aligned
//   3 = Aligned (requires two points)
//   4 = Middle aligned
//   5 = Fit (requires two points)

// 73 Vertical text justification type (optional, default = 0)
// Vertical alignment types:
//   0 = Baseline
//   1 = Bottom
//   2 = Middle (vertical center)
//   3 = Top

// 74 Vertical text justification type (optional, default = 0)
// Horizontal alignment types:
//   0 = left
//   1 = center
//   2 = right