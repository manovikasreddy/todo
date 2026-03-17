import React, { useState } from 'react'

function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  const handleAdd = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div style={{
      display: 'flex',
      gap: '0',
      marginBottom: '20px',
    }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new task..."
        style={{
          flex: 1,
          padding: '14px 18px',
          fontSize: '15px',
          fontFamily: 'Poppins, sans-serif',
          border: 'none',
          borderRadius: '12px 0 0 12px',
          outline: 'none',
          background: 'rgba(255,255,255,0.2)',
          color: '#fff',
          backdropFilter: 'blur(10px)',
        }}
      />
      <button
        onClick={handleAdd}
        style={{
          padding: '14px 24px',
          fontSize: '15px',
          fontFamily: 'Poppins, sans-serif',
          fontWeight: '600',
          border: 'none',
          borderRadius: '0 12px 12px 0',
          background: '#ff6b6b',
          color: '#fff',
          cursor: 'pointer',
          transition: 'background 0.2s',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => e.target.style.background = '#ee5a24'}
        onMouseLeave={e => e.target.style.background = '#ff6b6b'}
      >
        + Add
      </button>
    </div>
  )
}

export default TodoInput
