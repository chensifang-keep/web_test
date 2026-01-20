import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🎉 欢迎！</h1>
        <p className="subtitle">这是一个用于测试 Vercel 部署的简单前端应用</p>
        
        <div className="card">
          <h2>功能演示</h2>
          <p>点击下面的按钮来测试交互功能：</p>
          <div className="counter-section">
            <button className="button" onClick={() => setCount(count - 1)}>
              -
            </button>
            <span className="count">{count}</span>
            <button className="button" onClick={() => setCount(count + 1)}>
              +
            </button>
          </div>
        </div>

        <div className="info-section">
          <h3>✨ 技术栈</h3>
          <ul>
            <li>React 18</li>
            <li>Vite</li>
            <li>Vercel 部署</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
