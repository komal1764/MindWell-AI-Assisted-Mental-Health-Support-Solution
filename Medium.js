import { useNavigate } from "react-router-dom";

function Medium() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Medium Stress </h2>
      <button onClick={() => navigate("/handle-stress")}>
        Handle Stress
      </button>
    </div>
  );
}

export default Medium;
