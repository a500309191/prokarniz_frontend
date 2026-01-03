import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
// import { RemBlockType } from '@dxf/dynamicBlocks/types'
// import { TableType } from '@dxf/schemas/dxfTables/_ROOT/types'
// import { BlockType } from '@dxf/schemas/dxfBlocks/_ROOT/types'
// import { ObjectType } from '@dxf/schemas/dxfObjects/_ROOT/types'


const T = {
  // ...RemBlockType,
  // ...BlockType,
  ...EntityType,
  // ...TableType,
  // ...ObjectType
} as const
export type SuperType = typeof T[keyof typeof T]

export type Vertex2 = {
  x: number
  y: number
}

export type Vertex3 = {
  x: number
  y: number
  z: number
}