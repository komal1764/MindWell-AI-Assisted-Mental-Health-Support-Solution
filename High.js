import { useNavigate } from "react-router-dom";

function High() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>High Stress </h2>
      <button onClick={() => navigate("/handle-stress")}>
        Handle Stress
      </button>
    </div>
  );
}

export default High;
