import './App.css'
import Home from './Home'
import About from './About';
import { useState } from 'react';
import CounterComp from './CounterComp';

function App() {

  const [value, setvalue] = useState(0);
  console.log(value)
//0219
  function handleIncrement(){
    setvalue(value+1)
  }
  return (
    <div>
        <h1>This is App component, Count = {value}</h1>
        <button onClick={handleIncrement}>Increment</button>
        <Home/>
        <About x={value}/>

        <CounterComp/>
    </div>
  )
}

export default App
