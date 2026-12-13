import { useNavigate } from 'react-router-dom';
import { playBackSfx } from '../utils/sfx';

export default function SubpageHeader({ title, onPrev, onNext, showBumpers = false }) {
  const navigate = useNavigate();

  const handleBack = () => {
    playBackSfx();
    navigate('/');
  };

  return (
    <header className="p3r-sub-top">
      <button type="button" className="p3r-back-chip" onClick={handleBack}>
        <span className="p3r-btn-circle">⎋</span>
        <span>Back</span>
      </button>

      <div className="p3r-sub-banner">
        {showBumpers && (
          <button
            type="button"
            className="p3r-lr-btn"
            onClick={onPrev}
            aria-label="Previous tab"
          >
            <span className="p3r-lr-arrow">◄</span>
            <span className="p3r-lr-letter">L</span>
          </button>
        )}

        <h1 className="p3r-sub-giant-title">{title}</h1>

        {showBumpers && (
          <button
            type="button"
            className="p3r-lr-btn"
            onClick={onNext}
            aria-label="Next tab"
          >
            <span className="p3r-lr-letter">R</span>
            <span className="p3r-lr-arrow">►</span>
          </button>
        )}
      </div>
    </header>
  );
}
