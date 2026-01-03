import { Geometry } from './geometry'
import { Root } from '@dxf/schemas/keys'
import { XData } from '@dxf/schemas/keys'

// import { Block } from '@dxf/schemas/dxfBlocks/BLOCK/keys'

import { EntityRoot } from '@dxf/schemas/dxfEntities/_ROOT/keys'
import { Arc } from '@dxf/schemas/dxfEntities/ARC/keys'
import { Text } from '@dxf/schemas/dxfEntities/TEXT/keys'
import { Hatch } from '@dxf/schemas/dxfEntities/HATCH/keys'
import { Circle } from '@dxf/schemas/dxfEntities/CIRCLE/keys'
import { Attdef } from '@dxf/schemas/dxfEntities/ATTDEF/keys'
import { Attrib } from '@dxf/schemas/dxfEntities/ATTRIB/keys'
import { Insert } from '@dxf/schemas/dxfEntities/INSERT/keys'
import { Seqend } from '@dxf/schemas/dxfEntities/SEQEND/keys'
import { Dimension } from '@dxf/schemas/dxfEntities/DIMENSION/keys'
import { Lwpolyline } from '@dxf/schemas/dxfEntities/LWPOLYLINE/keys'

// import { TableRoot } from '@dxf/schemas/dxfTables/_ROOT/keys'
// import { Layer } from '@dxf/schemas/dxfTables/LAYER/keys'
// import { BlockRecord } from '@dxf/schemas/dxfTables/BLOCK_RECORD/keys'
//
// import { ObjectRoot } from '@dxf/schemas/dxfObjects/_ROOT/keys'
// import { Xrecord } from '@dxf/schemas/dxfObjects/XRECORD/keys'
// import { Dictionary } from '@dxf/schemas/dxfObjects/DICTIONARY/keys'
// import { Dimassoc } from '@dxf/schemas/dxfObjects/DIMASSOC/keys'


const SectionRoots = {
  ...EntityRoot,
  // ...TableRoot,
  // ...ObjectRoot,
  ...XData,
}

const K = {
  // COMMON
  ...Root,
  ...SectionRoots,
  ...Geometry,

  // ENTITIES
  ...Lwpolyline,
  ...Arc,
  ...Circle,
  ...Hatch,
  ...Attdef,
  ...Attrib,
  ...Insert,
  ...Seqend,
  ...Text,
  ...Dimension,

  // // OBJECTS
  // ...Dictionary,
  // ...Xrecord,
  // ...Dimassoc,
  //
  // // TABLES
  // ...Layer,
  // ...BlockRecord,
  //
  // // BLOCKS
  // ...Block,
} as const

export type Key = typeof K[keyof typeof K]