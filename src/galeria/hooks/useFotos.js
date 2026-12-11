import { useEffect, useState } from 'react'
import { buscarFotos } from '../../servicios/fotos.js'

// Custom hook: pide las fotos de una categoría, página a página.
export const useFotos = (categoria) => {
  // Qué página se quiere ver. Un objeto nuevo vuelve a pedirla, aunque sea la misma.
  const [peticion, setPeticion] = useState({ pagina: 1 })
  // Lo último que ha contestado el servidor, y a qué petición contestaba.
  const [resultado, setResultado] = useState({ peticion: null, fotos: [], totalPaginas: 0, error: '' })

  const { pagina } = peticion
  const { fotos, totalPaginas, error } = resultado
  // Se está cargando si la respuesta guardada no es la de la petición actual.
  const cargando = resultado.peticion !== peticion

  useEffect(() => {
    // Si llega otra petición antes de que esta conteste, su respuesta se ignora.
    let vigente = true

    const cargarFotos = async () => {
      try {
        const datos = await buscarFotos(categoria, peticion.pagina)
        if (vigente) {
          setResultado({ peticion, fotos: datos.fotos, totalPaginas: datos.totalPaginas, error: '' })
        }
      } catch (fallo) {
        console.error(fallo)
        if (vigente) {
          // Se conserva el total para poder seguir paginando si falla una página intermedia.
          setResultado((previo) => ({ peticion, fotos: [], totalPaginas: previo.totalPaginas, error: fallo.message }))
        }
      }
    }

    cargarFotos()

    return () => {
      vigente = false
    }
  }, [categoria, peticion])

  const cambiarPagina = (salto) => setPeticion((previa) => ({ pagina: previa.pagina + salto }))
  const reintentar = () => setPeticion((previa) => ({ ...previa }))

  return { pagina, fotos, totalPaginas, error, cargando, cambiarPagina, reintentar }
}
