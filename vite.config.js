import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import { buscarFotos } from './servidor/buscarFotos.js'

// En local no hay Vercel: este añadido hace que Vite conteste en /api/fotos
// igual que la función api/fotos.js.
const apiLocal = (clave) => {
  const montar = (servidor) => {
    servidor.middlewares.use('/api/fotos', async (req, res) => {
      const parametros = Object.fromEntries(new URL(req.url, 'http://localhost').searchParams)
      const { estado, cuerpo } = req.method === 'GET'
        ? await buscarFotos(parametros, clave)
        : { estado: 405, cuerpo: { error: 'Método no permitido.' } }

      res.statusCode = estado
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify(cuerpo))
    })
  }

  return { name: 'api-local', configureServer: montar, configurePreviewServer: montar }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // El tercer argumento '' permite leer variables sin el prefijo VITE_ (no van al navegador).
  const env = loadEnv(mode, process.cwd(), '')

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      apiLocal(env.UNSPLASH_ACCESS_KEY),
    ],
  }
})
