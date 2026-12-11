export const Paginacion = ({ categoria, pagina, totalPaginas, onAnterior, onSiguiente }) => {
  return (
    <nav className="paginacion" aria-label={`Paginación de ${categoria}`}>
      <button type="button" onClick={onAnterior} disabled={pagina === 1}>Anterior</button>
      <span>Página {pagina} de {totalPaginas}</span>
      <button type="button" onClick={onSiguiente} disabled={pagina >= totalPaginas}>Siguiente</button>
    </nav>
  )
}
