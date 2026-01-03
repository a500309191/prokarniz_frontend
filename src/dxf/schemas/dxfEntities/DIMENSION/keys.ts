export enum Dimension {
  dimensionType = '70',
  attachmentPoint = '71',
  textLineSpacingStyle = '72',
  actualMeasurement = '42',
  dimensionStyleName = '3',
  sX = '13',
  sY = '23',
  sZ = '33',
  eX = '14',
  eY = '24',
  eZ = '34',
}


// 70
// value 32 - default dimension which aligned by axes
// value 33 - aligned by line dimension
// value 160 ... ???
// ***
// in case of 32 value, must add at the end of the DIMENSION body:
// 100
// AcDbRotatedDimension


// 71
export enum AttachmentPoint {
  topLeft = '1',
  topCenter = '2',
  topRight = '3',
  middleLeft = '4',
  middleCenter = '5',
  middleRight = '6',
  bottomLeft = '7',
  bottomCenter = '8',
  bottomRight = '9',
}
