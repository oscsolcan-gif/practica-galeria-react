import { useState } from 'react'
import { Form } from '../components/Form.jsx'
import { GridCategory } from '../components/GridCategory.jsx'

// Lo que se ve nada más abrir la página.
const CATEGORIA_INICIAL = 'naturaleza'

export const GaleriaPage = () => {
  // La lista de categorías vive aquí; la más nueva va la primera.
  const [categorias, setCategorias] = useState([CATEGORIA_INICIAL])

  // Devuelve false si la categoría ya estaba, para que el formulario lo avise.
  const handleAddCategoria = (categoria) => {
    if (categorias.includes(categoria)) {
      return false
    }

    setCategorias([categoria, ...categorias])
    return true
  }

  return (
    <>
      <Form onAddCategoria={handleAddCategoria} />

      {categorias.map((categoria) => (
        <GridCategory key={categoria} categoria={categoria} />
      ))}
    </>
  )
}
