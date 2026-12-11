import { useState } from 'react'

export const Form = ({ onAddCategoria }) => {
  const [texto, setTexto] = useState('')
  const [aviso, setAviso] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // En minúsculas y sin espacios de más: «Gatos» y « gatos » son la misma categoría.
    const categoria = texto.trim().replace(/\s+/g, ' ').toLowerCase()

    if (categoria.length < 2) {
      setAviso('Escribe al menos 2 caracteres.')
      return
    }

    // La página decide: si ya la tiene, no la añade.
    if (!onAddCategoria(categoria)) {
      setAviso(`Ya tienes la categoría «${categoria}».`)
      return
    }

    setAviso('')
    setTexto('')
  }

  return (
    <form className="buscador" onSubmit={handleSubmit}>
      <label htmlFor="categoria">Categoría</label>
      <div className="buscador__fila">
        <input
          id="categoria"
          name="categoria"
          type="search"
          maxLength={40}
          placeholder="naturaleza, ciudad, animales…"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit">Añadir</button>
      </div>
      {aviso && <p className="aviso" role="alert">{aviso}</p>}
    </form>
  )
}
