import React, { useState } from 'react'
import TodoInput from './TodoInput.jsx'
import TodoItem from './TodoItem.jsx'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    setTodos(prev => [...prev, { id: Date.now(), text: text, done: false }])
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => t.done === false))
  }

  const remaining = todos.filter(t => t.done === false).length
  const completedCount = todos.filter(t => t.done === true).length

  return (
    <div style={{
      width: '100%',
      maxWidth: '520px',
    }}>

      {/* Title */}
      <h1 style={{
        fontSize: '42px',
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
        marginBottom: '8px',
        letterSpacing: '6px',
        textShadow: '0 2px 10px rgba(0,0,0,0.2)',
      }}>
        TODO
      </h1>
      <p style={{
        textAlign: 'center',
        color: 'rgba(255,255,255,0.7)',
        fontSize: '14px',
        marginBottom: '28px',
      }}>
        {remaining} task{remaining !== 1 ? 's' : ''} remaining
      </p>

      {/* Input */}
      <TodoInput onAdd={addTodo} />

      {/* Todo list */}
      <div>
        {todos.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '15px',
          }}>
            No tasks yet. Add one above!
          </div>
        )}
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>

      {/* Footer - clear completed */}
      {completedCount > 0 && (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '16px',
          padding: '12px 16px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '12px',
        }}>
          <span style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: '13px',
          }}>
            {completedCount} completed
          </span>
          <button
            onClick={clearCompleted}
            style={{
              background: 'rgba(255,107,107,0.3)',
              border: '1px solid rgba(255,107,107,0.6)',
              borderRadius: '8px',
              color: '#ffb8b8',
              cursor: 'pointer',
              fontSize: '13px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: '500',
              padding: '6px 14px',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,107,107,0.55)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,107,107,0.3)'}
          >
            Clear completed
          </button>
        </div>
      )}

    </div>
  )
}

export default App
