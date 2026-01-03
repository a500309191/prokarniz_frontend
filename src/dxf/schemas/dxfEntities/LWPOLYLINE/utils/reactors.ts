import { Root } from '@dxf/schemas/keys'

export function reactors(handles: string[]) {
  const body = [
    '{ACAD_REACTORS',
    Root.ownerHandle,
    ...handles,
    Root.xGroup,
    '}'
  ]
  return body.join('\n')
}