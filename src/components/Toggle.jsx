import React from 'react'
import { useToggle } from '../Hooks/useToggle';

const Toggle = () => {

    const { value, toggle } = useToggle();
  return (
    <div>
        <p>{value ? 'Включено' : 'Выключено'}</p>
        <button onClick={toggle}>Переключить</button>

    </div>
  )
}

export default Toggle
