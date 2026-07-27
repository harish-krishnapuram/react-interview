import { useNavigate } from "react-router-dom";

function NavigationButtons({ previous, next }) {

  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-between">

      <button
        className="btn btn-secondary"
        onClick={() => navigate(previous)}
      >
        ← Previous
      </button>

      <button
        className="btn btn-primary"
        onClick={() => navigate(next)}
      >
        Next →
      </button>

    </div>
  );
}

export default NavigationButtons;