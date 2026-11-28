import { useState } from 'react'
import './App.css'

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/+$/, '')

function App() {
  const [firstNumber, setFirstNumber] = useState('')
  const [secondNumber, setSecondNumber] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [activeOperation, setActiveOperation] = useState('')

  async function calculate(operation) {
    setError('')
    setResult(null)

    if (firstNumber.trim() === '' || secondNumber.trim() === '') {
      setError('Enter both numbers to continue.')
      return
    }

    const first = Number(firstNumber)
    const second = Number(secondNumber)

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      setError('Please enter valid numbers.')
      return
    }

    if (operation === 'divide' && second === 0) {
      setError('A number cannot be divided by zero.')
      return
    }

    setActiveOperation(operation)

    try {
      const query = new URLSearchParams({ a: String(first), b: String(second) })
      const response = await fetch(`${API_BASE_URL}/${operation}?${query}`)
      const responseBody = await response.json()

      if (!response.ok) {
        const detail = responseBody.detail
        throw new Error(
          typeof detail === 'string'
            ? detail
            : `The calculation failed (${response.status}).`,
        )
      }

      if (typeof responseBody.result !== 'number') {
        throw new Error('The API response must contain a numeric "result".')
      }

      setResult({
        operation,
        first,
        second,
        value: responseBody.result,
      })
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? 'Could not reach the calculator API. Check that the backend is running and the API URL is correct.'
          : requestError.message,
      )
    } finally {
      setActiveOperation('')
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    calculate('add')
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Sumspace home">
          <span className="brand-mark" aria-hidden="true">∑</span>
          <span>React Frontend UI sumspace</span>
        </a>
        <span className="api-status">
          <span className="status-dot" aria-hidden="true" />
          FastAPI calculator
        </span>
      </header>

      <section className="calculator-layout" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow">A little math goes a long way</p>
          <h1 id="page-title">Numbers,<br />meet answers.</h1>
          <p className="intro-copy">
            A simple space to add or divide two numbers. Your calculations are
            handled by the Python API.
          </p>
          <div className="operation-note">
            <span className="note-icon" aria-hidden="true">↗</span>
            <span>Clear inputs. Quick answers. No fuss.</span>
          </div>
        </div>

        <form className="calculator-card" onSubmit={handleSubmit}>
          <div className="card-heading">
            <div>
              <p className="card-kicker">THE CALCULATOR</p>
              <h2>Let’s work it out</h2>
            </div>
            <span className="card-symbol" aria-hidden="true">＋ ÷</span>
          </div>

          <div className="inputs">
            <label className="number-field">
              <span className="field-label">First number</span>
              <input
                type="number"
                step="any"
                value={firstNumber}
                onChange={(event) => setFirstNumber(event.target.value)}
                placeholder="e.g. 1"
                aria-label="First number"
              />
            </label>

            <div className="input-divider" aria-hidden="true">
              <span />
              <span>AND</span>
              <span />
            </div>

            <label className="number-field">
              <span className="field-label">Second number</span>
              <input
                type="number"
                step="any"
                value={secondNumber}
                onChange={(event) => setSecondNumber(event.target.value)}
                placeholder="e.g. 2"
                aria-label="Second number"
              />
            </label>
          </div>

          <div className="actions">
            <button
              className="action-button add-button"
              type="submit"
              disabled={Boolean(activeOperation)}
            >
              <span>Add</span>
              <span className="button-symbol" aria-hidden="true">＋</span>
            </button>
            <button
              className="action-button divide-button"
              type="button"
              onClick={() => calculate('divide')}
              disabled={Boolean(activeOperation)}
            >
              <span>{activeOperation === 'divide' ? 'Dividing…' : 'Divide'}</span>
              <span className="button-symbol" aria-hidden="true">÷</span>
            </button>
          </div>

          <div className="output" aria-live="polite" aria-atomic="true">
            {activeOperation && (
              <p className="output-message">Crunching the numbers…</p>
            )}
            {error && <p className="output-error">{error}</p>}
            {result && (
              <>
                <p className="result-label">
                  {result.operation === 'add' ? 'SUM' : 'QUOTIENT'}
                </p>
                <p className="result-equation">
                  {result.first} {result.operation === 'add' ? '+' : '÷'}{' '}
                  {result.second} <span>=</span>
                </p>
                <p className="result-value">{result.value}</p>
              </>
            )}
            {!activeOperation && !error && !result && (
              <p className="output-message">
                Your answer will appear here
              </p>
            )}
          </div>
          <p className="api-caption">Powered by your FastAPI backend</p>
        </form>
      </section>

      <footer className="page-footer">
        <span>Made for curious minds.</span>
        <span className="footer-decoration" aria-hidden="true">✳</span>
      </footer>
    </main>
  )
}

export default App
