'use client'
import React, { ReactNode } from 'react'

interface CustomButtonProps {
  label: ReactNode
  onClick?: () => void
  className?: string
}

const CustomButton: React.FC<CustomButtonProps> = ({ label, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden border border-purple-700 text-purple-700 px-6 py-4 text-xl rounded cursor-pointer group ${className || ''}`}
    >
      <span className="relative z-10 transition-colors duration-500 group-hover:text-white flex items-center justify-center gap-2">
        {label}
      </span>

      <span className="absolute inset-0 bg-purple-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out"></span>
    </button>
  )
}

export default CustomButton
