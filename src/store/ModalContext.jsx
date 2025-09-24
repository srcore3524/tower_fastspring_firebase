'use client';
import { createContext, useState, useContext, useCallback } from 'react'

const ModalContext = createContext(null)

export const ModalProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState(null)
  const [modalData, setModalData] = useState(null)
  
  const openModal = useCallback((type, data = null) => {
    setModalType(type)
    setModalData(data)
    setIsModalOpen(true)
  }, [])
  
  const closeModal = useCallback(() => {
    setIsModalOpen(false)
    setTimeout(() => {
      setModalType(null)
      setModalData(null)
    }, 300)
  }, [])
  
  const value = {
    isModalOpen,
    modalType,
    modalData,
    openModal,
    closeModal
  }
  
  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

export const useModal = () => {
  const context = useContext(ModalContext)
  if (context === null) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}