import { useFotos } from '../hooks/useFotos.js'
import { Card } from './Card.jsx'
import { Paginacion } from './Paginacion.jsx'

// El bloque de una categoría: cada uno pide y pagina sus propias fotos.
export const GridCategory = ({ categoria }) => {
  const { pagina, fotos, totalPaginas, error, cargando, cambiarPagina, reintentar } = useFotos(categoria)

  const hayRespuesta = !cargando
  // En una página intermedia la paginación sigue visible aunque no haya fotos, para poder volver.
  const hayPaginacion = hayRespuesta && (fotos.length > 0 || pagina > 1)

  return (
    <section className="bloque">
      <h2 className="categoria">Categoría: {categoria}</h2>
      {cargando && <p className="estado" role="status">Cargando…</p>}
      {hayRespuesta && error && (
        <div className="estado">
          <p className="aviso" role="alert">{error}</p>
          <button type="button" onClick={reintentar}>Reintentar</button>
        </div>
      )}
      {hayRespuesta && !error && fotos.length === 0 && (
        <p className="estado" role="status">No se han encontrado imágenes para «{categoria}».</p>
      )}

      {hayRespuesta && fotos.length > 0 && (
        <div className="galeria">
          {fotos.map((foto) => (
            <Card key={foto.id} {...foto} />
          ))}
        </div>
      )}

      {hayPaginacion && (
        <Paginacion
          categoria={categoria}
          pagina={pagina}
          totalPaginas={Math.max(totalPaginas, pagina)}
          onAnterior={() => cambiarPagina(-1)}
          onSiguiente={() => cambiarPagina(1)}
        />
      )}
    </section>
  )
}
