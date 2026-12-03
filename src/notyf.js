import { Notyf } from 'notyf'

export const notyf = new Notyf({
  duration: 3000,
  position: { x: 'right', y: 'top' },
  types: [
    {
      type: 'success',
      background: '#E50914',
      icon: { className: 'notyf__icon--success', tagName: 'i' }
    },
    {
      type: 'error',
      background: '#222',
      icon: { className: 'notyf__icon--error', tagName: 'i' }
    }
  ]
})
