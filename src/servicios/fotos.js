// El navegador pide las fotos a nuestro servidor, no a Unsplash.
export const buscarFotos = async (categoria, pagina) => {
  const parametros = new URLSearchParams({ categoria, pagina })
  let respuesta

  try {
    respuesta = await fetch(`/api/fotos?${parametros}`)
  } catch {
    throw new Error('No hay conexión. Revisa la red y vuelve a buscar.')
  }

  const datos = await respuesta.json().catch(() => null)

  if (!respuesta.ok || !datos) {
    throw new Error(datos?.error ?? 'No se ha podido hacer la búsqueda.')
  }

  return datos
}
