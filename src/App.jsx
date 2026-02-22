import { useState } from 'react'
import { runRandomAnimation } from './animations'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')

  const handleGreet = () => {
    setGreeting(name.trim() ? `Hello, ${name.trim()}!` : 'Hello!')
    runRandomAnimation()
  }

  return (
    <div id="animation-container" className="app-container">
      <main className="greeting-card">
        <h1 className="app-title">Greeting App</h1>
        <label htmlFor="name-input" className="label">
          Enter Your Name
        </label>
        <input
          id="name-input"
          type="text"
          className="input"
          placeholder="Type your name here"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          aria-label="Enter your name"
        />
        <button
          type="button"
          className="btn-greet"
          onClick={handleGreet}
          aria-label="Greet"
        >
          Greet
        </button>
        {greeting && (
          <p className="greeting-message" data-testid="greeting-message">
            {greeting}
          </p>
        )}
      </main>
    </div>
  )
}

export default App
