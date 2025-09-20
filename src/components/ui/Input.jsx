import React from 'react'

const Input = ({ 
  type = 'text',
  variant = 'default',
  className = '',
  label,
  error,
  ...props 
}) => {
  const baseClasses = 'block w-full rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
  
  const variants = {
    default: 'border-gray-300 px-3 py-2 text-sm',
    textarea: 'border-gray-300 px-3 py-2 text-sm min-h-[80px] resize-y'
  }
  
  const errorClasses = error ? 'border-red-300 focus:ring-red-500' : ''
  
  const InputComponent = variant === 'textarea' ? 'textarea' : 'input'
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-1">
          {label}
        </label>
      )}
      <InputComponent
        type={variant === 'textarea' ? undefined : type}
        className={`${baseClasses} ${variants[variant]} ${errorClasses} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default Input