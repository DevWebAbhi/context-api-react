import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter1 from './Counter1';
import Counter2 from './Counter2';

export const counterContext = createContext();


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <counterContext.Provider value={{count,setCount}}>
     <Counter1/>
     <Counter2/>
     </counterContext.Provider>
    </>
  )
}

export default App
