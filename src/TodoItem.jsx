import React from 'react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '14px 16px',
      marginBottom: '10px',
      background: todo.done ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)',
      borderRadius: '12px',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.2s',
    }}>

      {/* Checkbox */}
      <div
        onClick={() => onToggle(todo.id)}
        style={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          border: todo.done ? 'none' : '2px solid rgba(255,255,255,0.7)',
          background: todo.done ? '#ff6b6b' : 'transparent',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontSize: '13px',
          color: '#fff',
          fontWeight: '700',
          transition: 'all 0.2s',
        }}
      >
        {todo.done ? '✓' : ''}
      </div>

      {/* Text */}
      <span style={{
        flex: 1,
        fontSize: '15px',
        color: todo.done ? 'rgba(255,255,255,0.45)' : '#fff',
        textDecoration: todo.done ? 'line-through' : 'none',
        transition: 'all 0.2s',
        wordBreak: 'break-word',
      }}>
        {todo.text}
      </span>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        style={{
          background: 'rgba(255,107,107,0.25)',
          border: 'none',
          borderRadius: '8px',
          color: '#ff6b6b',
          cursor: 'pointer',
          fontSize: '16px',
          width: '32px',
          height: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 0.2s',
          fontFamily: 'Poppins, sans-serif',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,107,107,0.5)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,107,107,0.25)'}
      >
        ✕
      </button>
    </div>
  )
}

export default TodoItem
