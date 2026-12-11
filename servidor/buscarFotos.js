// Pide las fotos a Unsplash. La usan la función de Vercel (api/fotos.js)
// y el servidor de desarrollo de Vite (vite.config.js).
const URL_BUSQUEDA = 'https://api.unsplash.com/search/photos'
const FOTOS_POR_PAGINA = 12
// Unsplash pide que los enlaces lleven estos dos datos.
const REFERENCIA = '?utm_source=practica-galeria-react&utm_medium=referral'

export const buscarFotos = async (parametros, clave) => {
  const categoria = String(parametros.categoria ?? '').trim()
  const pagina = Number(parametros.pagina ?? 1)

  if (categoria.length < 2 || categoria.length > 40) {
    return { estado: 400, cuerpo: { error: 'Escribe entre 2 y 40 caracteres.' } }
  }
  if (!Number.isInteger(pagina) || pagina < 1) {
    return { estado: 400, cuerpo: { error: 'La página no es válida.' } }
  }
  if (!clave) {
    console.error('Falta UNSPLASH_ACCESS_KEY (en local: fichero .env.local).')
    return { estado: 500, cuerpo: { error: 'El servidor no está bien configurado.' } }
  }

  // Unsplash llama "query" y "page" a lo que aquí es "categoria" y "pagina".
  const consulta = new URLSearchParams({
    query: categoria,
    page: pagina,
    per_page: FOTOS_POR_PAGINA,
  })

  try {
    const respuesta = await fetch(`${URL_BUSQUEDA}?${consulta}`, {
      headers: { Authorization: `Client-ID ${clave}` },
    })

    if (respuesta.status === 429 || respuesta.headers.get('x-ratelimit-remaining') === '0' && !respuesta.ok) {
      return { estado: 429, cuerpo: { error: 'Se ha llegado al límite de búsquedas por hora. Prueba más tarde.' } }
    }
    if (!respuesta.ok) {
      console.error(`Unsplash ha respondido ${respuesta.status}`)
      return { estado: 502, cuerpo: { error: 'Unsplash no ha podido atender la búsqueda.' } }
    }

    const datos = await respuesta.json()

    return {
      estado: 200,
      cuerpo: {
        totalPaginas: datos.total_pages,
        // Solo se manda al navegador lo que la galería pinta.
        fotos: datos.results.map((foto) => ({
          id: foto.id,
          descripcion: foto.description || foto.alt_description || 'Foto sin descripción',
          textoAlternativo: foto.alt_description || foto.description || 'Foto sin descripción',
          imagen: foto.urls.small,
          enlace: foto.links.html + REFERENCIA,
          autor: foto.user.name,
          enlaceAutor: foto.user.links.html + REFERENCIA,
        })),
      },
    }
  } catch (error) {
    console.error('No se ha podido consultar Unsplash:', error)
    return { estado: 502, cuerpo: { error: 'No se ha podido conectar con Unsplash.' } }
  }
}
