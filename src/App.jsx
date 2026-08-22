import { useState } from 'react'

import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import './App.css'

const circleStyle = {
  display: "flex",
  justifyContent: "space-around"
}

const listStyle = {
  listStyle: "none",
  borderRadius: "50%",
  width: "50px", // 'with' ko 'width' kiya
  height: "50px",
  backgroundColor: "lightgray", // 'backgroundcolor' aur '-' ki ghalti theek ki
  display: "flex",
  justifyContent: 'center',
  alignItems: 'center', // Centering ke liye zaroori hai
  color: 'black'
}

function App() {
  const [step, setStep] = useState(1) // 'setstep' ko 'setStep' standard convention ke mutabiq kiya

  return (
    <>
      <div id="firstdev">
        <ul style={circleStyle}> {/* 'dtyle' ko 'style' kiya */}
          <li style={{
            ...listStyle,
            backgroundColor: step === 1 ? "purple" : "lightgray" // Conditional styling theek ki
          }}>1</li>
          <li style={{
            ...listStyle,
            backgroundColor: step === 2 ? "purple" : "lightgray"
          }}>2</li>
          <li style={{
            ...listStyle,
            backgroundColor: step === 3 ? "purple" : "lightgray"
          }}>3</li>
        </ul>
      </div>
      
      <div id="seconddev">
        <h1>Step {step}: {step === 1 ? "Learn React" : step === 2 ? "Build Projects" : "Get a Job"}</h1>
      </div>
      
      <div id="btns">
        <button onClick={() => setStep(prev => Math.max(prev - 1, 1))}>Previous</button>
        <button onClick={() => setStep(prev => Math.min(prev + 1, 3))}>Next</button>
      </div>
    </>
  )
}

export default App