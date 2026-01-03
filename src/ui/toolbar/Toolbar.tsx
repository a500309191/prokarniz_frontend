import './Toolbar.scss'
import { AddDXFButton } from '@src/ui/toolbar/addDXFButton/AddDXFButton.tsx'
import { AddPicsButton } from '@src/ui/toolbar/addPicsButton/AddPicsButton.tsx'

export function Toolbar() {
  return (
    <div className={'toolbar'}>
      <AddDXFButton />
      <AddPicsButton />
    </div>
  )
}