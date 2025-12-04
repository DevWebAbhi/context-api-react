import React, { useContext } from 'react'
import { counterContext } from './App'
const Counter1 = () => {
    const counter = useContext(counterContext);
  return (
    <div>
        <p>{counter.count}</p>
        <button
            onClick={()=>counter.setCount(counter.count+1)}
        >incri</button>
    </div>
  )
}

export default Counter1