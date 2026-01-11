import {useState} from 'react'
import './App.css'
import Poll from "./pages/poll";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <br/>
        <Poll/>
      </div>
    </>
  )
}

export default App
