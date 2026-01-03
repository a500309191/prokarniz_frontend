export enum Hatch {
  // COMMON
  patternName = '2',
  patternBaseX = '10',
  patternBaseY = '20',
  hatchPatternScale = '41',
  hatchPatternAngle = '52',
  solidFillFlag = '70',
  default = '71',
  boundaryType = '75',
  hatchPatternType = '76', // HatchPatternType
  hatchPatternDouble = '77',
  patternLineNumber = '78',
  boundariesNumber = '91',
  indentPointsNumber = '98',
  // PATTERN DATA
  patternLineBasePointX = '43',
  patternLineBasePointY = '44',
  patternLineOffsetX = '45',
  patternLineOffsetY = '46',
  dashLength = '49',
  patternLineAngle = '53',
  numberOfDashLengthItems = '79',
  // BOUNDARY PATH DATA
  edgeType = '72', // EdgeType
  boundaryPathTypeFlag = '92', // BoundaryPathTypeFlag
  edgeNumber = '93',
  numberOfSourceBoundaryObjects = '97',
  referenceToSourceBoundaryObjects = '330',


  gradientIndicator = '450',
  reserved = '451',
  hatchRotationAngle = '460',
  gradientDefinition = '461',
  colorGradient = '452', // ColorGradient
  colorTint = '462',
  numberOfColors = '453',
  gradientType = '470',
  MPolygon = '63',
  reserved2 = '463',
}


// 452
export enum ColorGradient {
  twoColorGradient = '0',
  singleColorGradient = '1',
}


// key 76
export enum HatchPatternType {
  userDefined = '0',
  predefined = '1',
  custom = '2',
}

// key: 92
export enum BoundaryPathTypeFlag {
  default = '0',
  external = '1',
  polyline = '2',
  derived = '4',
  textbox = '8',
  outermost = '16',
}

// key: 72
export enum EdgeType {
  line = '1',
  circularArc = '2',
  ellipticArc = '3',
  spline = '4'
}

export enum PolylineBoundaryGroupCode {
  hasBulgeFlag = '72',
  isClosedFlag = '73',
  numberOfPolylineVertices = '93',
  vertexLocation = '10',
  vertexLocationY = '20',
  bulge = '42'
}
export enum LineEdgeGroupCode {
  startPoint = '10',
  startPointY = '20',
  endPoint = '11',
  endPointY = '21'
}
export enum ArcEdgeGroupCode {
  centerPoint = '10',
  centerPointY = '20',
  radius = '40',
  startAngle = '50',
  endAngle = '51',
  isCounterclockwiseFlag = '73'
}
export enum EllipseEdgeGroupCode {
  centerPoint = '10',
  centerPointY = '20',
  majorAxisEndPoint = '11',
  majorAxisEndPointY = '21',
  minorAxisRatio = '40',
  startAngle = '50',
  endAngle = '51',
  isCounterclockwiseFlag = '73'
}
export enum SplineEdgeGroupCode {
  degree = '94',
  rational = '73',
  periodic = '74',
  numberOfKnots = '95',
  numberOfControlPoints = '96',
  knotValue = '40',
  controlPoint = '10',
  controlPointY = '20',
  weight = '42',
  numberOfFitData = '97',
  fitDatum = '11',
  fitDatumY = '21',
  startTangent = '12',
  startTangentY = '22',
  endTangent = '13',
  endTangentY = '23'
}

