import './AddPicsButton.scss'

export function AddPicsButton() {
  const onClick = () => { console.log('add pics') }
  return (
    <div className={'add-pics-button add-button'} onClick={onClick}>
      +
    </div>
  )
}