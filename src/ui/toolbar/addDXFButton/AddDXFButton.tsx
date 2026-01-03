import './AddDXFButton.scss'
import DxfParser from 'dxf-parser'
import { ChangeEvent } from 'react'
import { POINT } from '@dxf/schemas/abstract/POINT.ts'
import { LINE } from '@dxf/schemas/abstract/LINE.ts'
import { context } from '@src/context/context.ts'
import { LWPOLYLINE } from '@dxf/schemas/dxfEntities/LWPOLYLINE/LWPOLYLINE.ts'


export function AddDXFButton() {
  const onChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const parser = new DxfParser()
    const dxfText = await file.text()
    const dxf = parser.parseSync(dxfText)
    if (!dxf) return

    const lines: LINE[] = dxf.entities.filter((entity) => {
      return entity.type === 'LINE' && entity.layer === 'LEICA_MEASURED_LINE'
    }).map(line => {
      // @ts-expect-error ...
      const { vertices } = line
      const p1 = vertices[0]
      const p2 = vertices[1]
      const A = new POINT(p1.x, p1.y)
      const B = new POINT(p2.x, p2.y)
      return new LINE(A, B)
    })

    const points = lines.map(line => line.A)
    const lastLine = lines.at(-1)
    points.push(lastLine.B)

    const lwpolyline = new LWPOLYLINE(points)
    console.log('lwpolyline: ', lwpolyline)

    context.drawing.scene.add(lwpolyline.three)
    lwpolyline.zoomTo()
    lwpolyline.setOffset(0.25)
    // lwpolyline.setOffset(0.5)
    // lwpolyline.setOffset(0.75)
    // lwpolyline.setOffset(0.95)
    // lwpolyline.setOffset(1)
    // lwpolyline.setOffset(1.1)
    // lwpolyline.setOffset(1.25)
    // lwpolyline.setOffset(1.5)
    // lwpolyline.setOffset(2)
    // lwpolyline.setOffset(3)

    // СДЕЛАТЬ ПОЛИГОН В КОТОРЫЙ УЖЕ ДОЛЖНЫ ВХОДИТЬ ТОЧКИ

  }
  return (
    <>
      <label htmlFor={'dxf'} className={'add-dxf-button add-button'}>
        +
      </label>
      <input accept={'.dxf,.dwg'} className={'button-input'} id={'dxf'} type={'file'} onChange={onChange} />
    </>
  )
}










