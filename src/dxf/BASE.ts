import { Key } from '@dxf/utils/keys/main'
import { Root } from '@dxf/schemas/keys'


export class BASE {
  public toFloat(value: number | undefined, scale: number = 1) {
    if (value === undefined) {
      return undefined
    } else {
      if (value % 1) {
        return String(value * scale)
      } else {
        return `${String(Math.round(value) * scale)}.0`
      }
    }

  }

  public toNumber(value: number | undefined) {
    if (value === undefined) {
      return undefined
    } else {
      return String(value)
    }
  }

  public toBoolean(value: boolean | undefined) {
    if (value === undefined) {
      return undefined
    } else {
      return value ? '1' : '0'
    }
  }

  public toTrueColor(hex?: string) {
    if (hex) {
      hex = hex.replace('#', '')

      if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
        throw new Error('Wrong HEX. Expected input: "#RRGGBB" / "RRGGBB"')
      }

      const r = parseInt(hex.substring(0, 2), 16)
      const g = parseInt(hex.substring(2, 4), 16)
      const b = parseInt(hex.substring(4, 6), 16)

      return String((r << 16) | (g << 8) | b)
    }
    return undefined
  }

  public toTransparency(percent: number | undefined) {
    if (percent) {
      const BASE = 33554687
      const clamped = Math.max(0, Math.min(90, percent))
      const alpha = Math.round(255 * (clamped / 100))
      return String(BASE - alpha)
    }
    return undefined
  }

  public setProp = (key: Key, value: string | undefined) => value ? `${key}\n${value}` : ''

  private xGroupsMap: { [key in XGroupType]?: string[] } = {}

  public setXGroup(handles: string[], xGroupType: XGroupType) {
    if (!this.xGroupsMap[xGroupType]) {
      this.xGroupsMap[xGroupType] = []
    }
    handles.forEach(handle => this.xGroupsMap[xGroupType].push(handle))
  }

  get xGroup() {
    const xGroupsCollection: string[] = []
    Object.entries(this.xGroupsMap).forEach(([xGroupType, handles]) => {
      const links = handles.map(handle => {
        return [
          XGroupLink[xGroupType],
          handle
        ].join('\n')
      }).join('\n')
      const xGroupDefinition = [
        Root.xGroup,
        `{${xGroupType}`,
        links,
        Root.xGroup,
        '}'
      ].join('\n')
      xGroupsCollection.push(xGroupDefinition)
    })
    return xGroupsCollection.join('\n')
  }


}


export enum XGroupType {
  ACAD_XDICTIONARY = 'ACAD_XDICTIONARY',
  ACAD_REACTORS = 'ACAD_REACTORS',
  BLKREFS = 'BLKREFS',
}

export const XGroupLink: { [key in XGroupType]: number } = {
  [XGroupType.ACAD_XDICTIONARY]: 360,
  [XGroupType.ACAD_REACTORS]: 330,
  [XGroupType.BLKREFS]: 331,
}