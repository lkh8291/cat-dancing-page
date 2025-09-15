import DancingCat from './components/DancingCat'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🐱 댄싱 고양이 🐱</h1>
        <p>고양이가 춤을 추는 웹페이지입니다!</p>
      </header>
      <main className="app-main">
        <DancingCat />
      </main>
      <footer className="app-footer">
        <p>Powered by React + Vite</p>
      </footer>
    </div>
  )
}

export default App