import './App.scss'
import { Drawing } from './ui/drawing/Drawing.tsx'
import { Toolbar } from '@src/ui/toolbar/Toolbar.tsx'

function App() {
  return (
    <div className={'app'}>
      <Toolbar />
      <Drawing />
    </div>
  )
}

export default App
