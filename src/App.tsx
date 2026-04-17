import { useState } from 'react'
import './App.css'
import CryptoJS from 'crypto-js'

function App() {
  const [key, setKey] = useState('')
  const [message, setMessage] = useState('')

  const tryDecipher = (text: string, key: string): string | null => {
    try {
      const bytes = CryptoJS.AES.decrypt(text, key)
      const decrypted = bytes.toString(CryptoJS.enc.Utf8)
      if (!decrypted) return null
      return decrypted
    } catch {
      return null
    }
  }

  const cipher = () => {
    if (!key || !message) return
    const encrypted = CryptoJS.AES.encrypt(message, key).toString()
    setMessage(encrypted)
  }

  const decipher = () => {
    const decrypted = tryDecipher(message, key)
    if (!decrypted) return
    setMessage(decrypted)
  }

  const unroll = () => {
    if (!key || !message) return

    var current = message

    while (true) {
      const result = tryDecipher(current, key)
      if (!result) break
      current = result
    }

    setMessage(current)
  }

  return (
    <div className="App">
      <h2>AES Cipher</h2>

      <div>
        <label>Key:</label>
        <input
          type="text"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
      </div>

      <div style={{ marginTop: '1rem' }}>
        <label>Message:</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </div>

      <div style={{ marginTop: '1rem' }}>
        <button onClick={cipher}>Cipher →</button>
        <button onClick={decipher} style={{ marginLeft: '1rem' }}>
          ← Decipher
        </button>
      </div>
      <div style={{ marginTop: '1rem' }}>
        <button onClick={unroll}>Return to plain text</button>
      </div>
    </div>
  )
}

export default App