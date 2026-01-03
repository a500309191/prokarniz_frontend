import { Components } from '@src/context/components/Components.ts'
import { Objects } from '@src/context/objects/Objects.ts'
import { Drawing } from '@src/context/drawing/Drawing.ts'

export const context = (() => {
  let drawing: Drawing | null = null
  let components: Components | null = null
  let objects: Objects | null = null
  let initialized = false

  return {
    async init(container: HTMLDivElement) {
      if (initialized) {
        console.warn('Context already initialized')
      } else {
        initialized = true
        drawing = new Drawing(container)
        components = new Components()
        objects = await Objects.init(drawing)
      }
    },

    get drawing(): Drawing {
      if (!drawing) {
        throw new Error('Context not initialized yet')
      }
      return drawing
    },

    get components(): Components {
      if (!components) {
        throw new Error('Context not initialized yet')
      }
      return components
    },

    get objects(): Objects {
      if (!objects) {
        throw new Error('Context not initialized yet')
      }
      return objects
    },

    destroy() {
      drawing = null
      components = null
      initialized = false
    },
  }
})()
