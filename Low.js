import { useNavigate } from "react-router-dom";

function Low() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Low Stress </h2>
      <button onClick={() => navigate("/handle-stress")}>
        Handle Stress
      </button>
    </div>
  );
}

export default Low;
