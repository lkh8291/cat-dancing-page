import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'
import { useAnimation } from '../hooks/useAnimation'

const DancingCat = () => {
  const { isAnimating, toggleAnimation } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}
        onClick={toggleAnimation}
      >
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>
      <div className="controls">
        <button
          className={`dance-btn ${isAnimating ? 'active' : ''}`}
          onClick={toggleAnimation}
          aria-label={isAnimating ? "애니메이션 정지" : "애니메이션 시작"}
        >
          {isAnimating ? '🛑 멈춤' : '💃 춤추기'}
        </button>
        <p className="instructions">
          {isAnimating ? '고양이가 춤추고 있어요!' : '고양이를 클릭하거나 버튼을 눌러보세요!'}
        </p>
      </div>
    </div>
  )
}

export default DancingCat