import { useState } from 'react'
import boxLogo from '/box-logo.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a target="_blank">
          <img src={boxLogo} className="logo" alt="Box logo" />
        </a>
      </div>
      <h1>Hacking-labs</h1>
      <div className="card">
        <p>
          Hacking-Labs provides intentionally vulnerable web applications, distributed as Dockerfiles, designed to help practitioners develop and practice penetration testing skills in a controlled environment.
          <br/>
          Sorry! Hacking-labs is still under development. You can still consult the pocs for the <a href="https://github.com/cos-imo/hacking-labs">first three labs</a>. 
        </p>
      </div>
      <p className="read-the-docs">
        These resources are intended strictly for educational and training purposes.
      </p>
    </>
  )
}

export default App
