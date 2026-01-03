import { SuperType } from '@dxf/utils/types'
import { EntityType } from '@dxf/schemas/dxfEntities/_ROOT/types'
// import { TableType } from '@dxf/schemas/dxfTables/_ROOT/types'
// import { BlockType } from '@dxf/schemas/dxfBlocks/_ROOT/types'
// import { ObjectType } from '@dxf/schemas/dxfObjects/_ROOT/types'
// import { TABLES } from '@dxf/sectionConnector/sections/TABLES/types'


export const typesMap: {
  [key in SuperType]?: {
    class: string
    subclass: string
  }
} = {
  // ENTITIES SECTION
  [EntityType.lwpolyline]: {
    class: 'LWPOLYLINE',
    subclass: 'AcDbPolyline'
  },
  [EntityType.circle]: {
    class: 'CIRCLE',
    subclass: 'AcDbCircle'
  },
  [EntityType.arc]: {
    class: 'ARC',
    subclass: 'AcDbArc'
  },
  [EntityType.hatch]: {
    class: 'HATCH',
    subclass: 'AcDbHatch'
  },
  [EntityType.attdef]: {
    class: 'ATTDEF',
    subclass: 'AcDbAttributeDefinition'
  },
  [EntityType.attrib]: {
    class: 'ATTRIB',
    subclass: 'AcDbAttribute'
  },
  [EntityType.text]: {
    class: 'TEXT',
    subclass: 'AcDbText'
  },
  [EntityType.insert]: {
    class: 'INSERT',
    subclass: 'AcDbBlockReference'
  },
  [EntityType.seqend]: {
    class: 'SEQEND',
    subclass: 'AcDbEntity'
  },
  [EntityType.dimension]: {
    class: 'DIMENSION',
    subclass: 'AcDbDimension'
  },

  // // TABLES SECTION
  // [TableType.layer]: {
  //   class: 'LAYER',
  //   subclass: 'AcDbLayerTableRecord'
  // },
  // [TableType.blockRecord]: {
  //   class: 'BLOCK_RECORD',
  //   subclass: 'AcDbBlockTableRecord'
  // },
  //
  // // BLOCKS SECTION
  // [BlockType.block]: {
  //   class: 'BLOCK',
  //   subclass: 'AcDbBlockBegin'
  // },
  // [BlockType.endblock]: {
  //   class: 'ENDBLK',
  //   subclass: 'AcDbBlockEnd'
  // },
  //
  //
  // // OBJECTS SECTION
  // [ObjectType.dictionary]: {
  //   class: 'DICTIONARY',
  //   subclass: 'AcDbDictionary'
  // },
  // [ObjectType.xrecord]: {
  //   class: 'XRECORD',
  //   subclass: 'AcDbXrecord'
  // },
  // [ObjectType.blockRepData]: {
  //   class: 'ACDB_BLOCKREPRESENTATION_DATA',
  //   subclass: 'AcDbBlockRepresentationData'
  // },
  // [ObjectType.dimassoc]: {
  //   class: 'DIMASSOC',
  //   subclass: 'AcDbDimAssoc'
  // },
}


export enum DefaultSubclass {
  entity = 'AcDbEntity',
  block = 'AcDbEntity',
  table = 'AcDbSymbolTableRecord',

  // object = 'AcDbSymbolTableRecord',
}

export enum Section {
  HEADER = 'HEADER',
  CLASSES = 'CLASSES',
  ENTITIES = 'ENTITIES',
  OBJECTS = 'OBJECTS',
  TABLES = 'TABLES',
  BLOCKS = 'BLOCKS',
}

export type SectionsObject = {
  // [Section.TABLES]?: TABLES
  [Section.HEADER]?: string
  [Section.CLASSES]?: string
  [Section.ENTITIES]?: string
  [Section.OBJECTS]?: string
  [Section.BLOCKS]?: string
}