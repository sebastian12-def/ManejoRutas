import { useNavigate } from "react-router-dom";

function Servicios() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Nuestros Servicios</h1>
      <button onClick={() => navigate("/")}>
        Regresar al Dashboard
      </button>
    </div>
  );
}

export default Servicios;