import { useParams } from "react-router-dom";

function ProyectoDetalle() {
  const { codigo } = useParams();

  return (
    <div>
      <h1>Detalle del Proyecto</h1>
      <p>Estás viendo el código del proyecto: <strong>{codigo}</strong></p>
    </div>
  );
}

export default ProyectoDetalle;