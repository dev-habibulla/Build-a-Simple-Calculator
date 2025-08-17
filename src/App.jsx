import { useState } from 'react'
import './App.css'
import Calculator from './components/Calculator'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1> Simple Calculator</h1>
        <p>Module 3 React Assignment</p>
      </header>
      <main>
        <Calculator />
      </main>
    </div>
  )
}

export default App
