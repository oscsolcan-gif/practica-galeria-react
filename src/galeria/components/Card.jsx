export const Card = ({ descripcion, textoAlternativo, imagen, enlace, autor, enlaceAutor }) => {
  return (
    <figure className="foto">
      <img src={imagen} alt={textoAlternativo} loading="lazy" />
      <figcaption>
        <p className="foto__descripcion">{descripcion}</p>
        <p>
          Foto de{' '}
          <a href={enlaceAutor} target="_blank" rel="noreferrer">{autor}</a>
          {' '}en{' '}
          <a href="https://unsplash.com/?utm_source=practica-galeria-react&utm_medium=referral" target="_blank" rel="noreferrer">Unsplash</a>
        </p>
        <a href={enlace} target="_blank" rel="noreferrer">Ver la foto original</a>
      </figcaption>
    </figure>
  )
}
