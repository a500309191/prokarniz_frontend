class HandleGenerator {
  public static getInstance(): HandleGenerator {
    if (!HandleGenerator.instance) {
      HandleGenerator.instance = new HandleGenerator()
    }
    return HandleGenerator.instance
  }
  private static instance: HandleGenerator

  private counter = 0x10

  constructor() {}

  public getHandle() {
    const handle = this.counter
    this.counter++
    return handle.toString(16).toUpperCase()

  }

  private blockNameCounter = 999
  public getBlockName() {
    this.blockNameCounter += 1
    return `*U${this.blockNameCounter}`
  }

}

export const handleGenerator = HandleGenerator.getInstance()