import { useEffect, useRef } from 'react'


export default function Modal({ className, label, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog.close()
    }
  }, [])
  return (
    <dialog ref={ref} className={className} aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === ref.current && onClose()}>
      <button type="button" className="close" onClick={onClose} aria-label="Close">×</button>
      {children}
    </dialog>
  )
}
