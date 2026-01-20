import { useState } from 'react'
import './App.css'

function App() {
  const [dailyGoal, setDailyGoal] = useState(5)

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🥗 EatBetter</h1>
        <p className="subtitle">让健康饮食变得简单有趣</p>
        
        <div className="card">
          <h2>今日健康目标</h2>
          <p>调整你的每日健康饮食目标：</p>
          <div className="counter-section">
            <button className="button" onClick={() => setDailyGoal(Math.max(1, dailyGoal - 1))}>
              -
            </button>
            <span className="count">{dailyGoal}</span>
            <button className="button" onClick={() => setDailyGoal(dailyGoal + 1)}>
              +
            </button>
          </div>
          <p className="goal-text">{dailyGoal} 份健康餐食</p>
        </div>

        <div className="info-section">
          <h3>✨ EatBetter 特色</h3>
          <ul>
            <li>🥑 营养追踪</li>
            <li>📊 健康分析</li>
            <li>🎯 目标管理</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
