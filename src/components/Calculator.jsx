import { useState } from 'react'
import './Calculator.css'

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  // Function to input numbers
  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  // Function to input decimal point
  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  // Function to clear everything
  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  // Function to perform operations
  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)
      
      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  // Function to calculate result
  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return firstValue / secondValue
      default:
        return secondValue
    }
  }

  // Function to handle equals
  const handleEquals = () => {
    if (!previousValue || !operation) return

    const inputValue = parseFloat(display)
    const newValue = calculate(previousValue, inputValue, operation)
    
    setDisplay(String(newValue))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  // Function to handle percentage
  const handlePercentage = () => {
    const currentValue = parseFloat(display)
    const newValue = currentValue / 100
    setDisplay(String(newValue))
  }

  // Function to handle plus/minus
  const handlePlusMinus = () => {
    const currentValue = parseFloat(display)
    const newValue = -currentValue
    setDisplay(String(newValue))
  }

  return (
    <div className="calculator">
      <div className="calculator-display">
        <div className="calculator-expression">
          {previousValue !== null && operation && (
            <span>{previousValue} {operation}</span>
          )}
        </div>
        <div className="calculator-input">{display}</div>
      </div>
      
      <div className="calculator-buttons">
        {/* First row */}
        <button className="calculator-button function" onClick={clear}>
          AC
        </button>
        <button className="calculator-button function" onClick={handlePlusMinus}>
          ±
        </button>
        <button className="calculator-button function" onClick={handlePercentage}>
          %
        </button>
        <button 
          className={`calculator-button operator ${operation === '÷' ? 'active' : ''}`}
          onClick={() => performOperation('÷')}
        >
          ÷
        </button>

        {/* Second row */}
        <button className="calculator-button number" onClick={() => inputNumber(7)}>
          7
        </button>
        <button className="calculator-button number" onClick={() => inputNumber(8)}>
          8
        </button>
        <button className="calculator-button number" onClick={() => inputNumber(9)}>
          9
        </button>
        <button 
          className={`calculator-button operator ${operation === '×' ? 'active' : ''}`}
          onClick={() => performOperation('×')}
        >
          ×
        </button>

        {/* Third row */}
        <button className="calculator-button number" onClick={() => inputNumber(4)}>
          4
        </button>
        <button className="calculator-button number" onClick={() => inputNumber(5)}>
          5
        </button>
        <button className="calculator-button number" onClick={() => inputNumber(6)}>
          6
        </button>
        <button 
          className={`calculator-button operator ${operation === '-' ? 'active' : ''}`}
          onClick={() => performOperation('-')}
        >
          −
        </button>

        {/* Fourth row */}
        <button className="calculator-button number" onClick={() => inputNumber(1)}>
          1
        </button>
        <button className="calculator-button number" onClick={() => inputNumber(2)}>
          2
        </button>
        <button className="calculator-button number" onClick={() => inputNumber(3)}>
          3
        </button>
        <button 
          className={`calculator-button operator ${operation === '+' ? 'active' : ''}`}
          onClick={() => performOperation('+')}
        >
          +
        </button>

        {/* Fifth row */}
        <button className="calculator-button number zero" onClick={() => inputNumber(0)}>
          0
        </button>
        <button className="calculator-button number" onClick={inputDecimal}>
          .
        </button>
        <button className="calculator-button operator equals" onClick={handleEquals}>
          =
        </button>
      </div>
    </div>
  )
}

export default Calculator
