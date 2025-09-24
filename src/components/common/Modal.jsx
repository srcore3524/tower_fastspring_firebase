'use client';
import { useEffect } from 'react'
import { FaTimes } from 'react-icons/fa'
import '@/styles/Modal.css'

const Modal = ({ children, onClose }) => {
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    
    window.addEventListener('keydown', handleEscKey)
    document.body.style.overflow = 'hidden'
    
    return () => {
      window.removeEventListener('keydown', handleEscKey)
      document.body.style.overflow = 'auto'
    }
  }, [onClose])
  
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }
  
  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose} aria-label="Close modal">
          <FaTimes />
        </button>
        {children}
      </div>
    </div>
  )
}

export default Modal