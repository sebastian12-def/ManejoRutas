import { useParams } from "react-router-dom";

function ProyectoDetalle() {
  const { codigo } = useParams(); 

  return (
    <div>
      <section>
        <h1>Detalle del Producto</h1>
        <p>Estás viendo el código del proyecto: <strong>{codigo}</strong></p>
      </section>

      <section>
        <h2>Cuestionario de Afianzamiento</h2>
        <article>
          <h3>¿Qué es una SPA?</h3>
          <p>Es una aplicación de una sola página que carga una única vez y cambia el contenido dinámicamente sin que el navegador tenga que recargar o refrescarse por completo.</p>
        </article>
        <article>
          <h3>¿Para qué sirve BrowserRouter?</h3>
          <p>Es el componente principal que envuelve toda tu aplicación para activar el sistema de rutas y sincronizar la UI con la URL.</p>
        </article>
        <article>
          <h3>¿Cuál es la función de Route?</h3>
          <p>Establece el vínculo entre una ruta específica (path) y el componente que se debe mostrar en pantalla.</p>
        </article>
        <article>
          <h3>¿Qué hace useParams?</h3>
          <p>Es un hook que se usa para extraer los valores dinámicos que vienen en la URL, como el código de un proyecto.</p>
        </article>
        <article>
          <h3>¿Cuándo usarías useNavigate?</h3>
          <p>Se usa para cambiar de página de forma automática mediante código, por ejemplo, al pulsar un botón.</p>
        </article>
      </section>
    </div>
  ); 
} 

export default ProyectoDetalle;