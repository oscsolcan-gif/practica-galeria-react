// Función de servidor (Vercel). Responde a GET /api/fotos?categoria=...&pagina=...
// La clave de Unsplash se queda aquí: nunca llega al navegador.
import { buscarFotos } from '../servidor/buscarFotos.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido.' })
  }

  const { estado, cuerpo } = await buscarFotos(req.query, process.env.UNSPLASH_ACCESS_KEY)
  return res.status(estado).json(cuerpo)
}
