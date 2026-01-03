import Drawing from '@src/context/drawing'

export class Objects {
  static async init(drawing: Drawing) {
    // define objects
    return new this()
  }
  constructor() {}
}
