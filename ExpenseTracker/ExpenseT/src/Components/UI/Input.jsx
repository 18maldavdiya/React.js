import React from 'react'

function Input({type,label,placeholder, register}) {
  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor={type} className='text-sm font-semibold first-letter:uppercase'>{label}</label>
      <input 
      {...register(label)}
      type={type} placeholder={placeholder} className='border-gray-200 px-4 py-2' rounded/>
    </div>
  )
}

export default Input
