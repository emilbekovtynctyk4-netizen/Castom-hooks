import React from 'react'
import { useInput } from '../Hooks/useInput';
    
const Input = () => {
    const name = useInput()
  return (
    <div>
        <input {...name} />
        <p>Приветик {name.value}</p>
    </div>
  )
}

export default Input
