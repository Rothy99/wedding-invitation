import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const VIRTUAL_ALBUM_ID = 'virtual:full-image-album'
const RESOLVED_VIRTUAL_ALBUM_ID = '\0' + VIRTUAL_ALBUM_ID
const IMAGE_EXTENSIONS = /\.(jpe?g|png|webp|avif|gif)$/i

function fullImageAlbumPlugin(): Plugin {
  const albumDir = path.resolve(process.cwd(), 'public/full_image')

  const scanAlbumImages = () => {
    if (!fs.existsSync(albumDir)) {
      return []
    }

    return fs
      .readdirSync(albumDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
      .map((filename) => ({
        filename,
        url: `/full_image/${encodeURIComponent(filename)}`,
      }))
  }

  return {
    name: 'full-image-album',
    resolveId(id) {
      if (id === VIRTUAL_ALBUM_ID) {
        return RESOLVED_VIRTUAL_ALBUM_ID
      }
      return null
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ALBUM_ID) {
        const images = scanAlbumImages()
        return `export const fullImageAlbum = ${JSON.stringify(images)};\nexport default fullImageAlbum;\n`
      }
      return null
    },
    configureServer(server) {
      if (fs.existsSync(albumDir)) {
        server.watcher.add(albumDir)
      }

      const handleAlbumChange = (changedPath: string) => {
        if (path.resolve(changedPath).startsWith(albumDir)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ALBUM_ID)
          if (mod) {
            server.moduleGraph.invalidateModule(mod)
          }
          server.ws.send({ type: 'full-reload' })
        }
      }

      server.watcher.on('add', handleAlbumChange)
      server.watcher.on('unlink', handleAlbumChange)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), fullImageAlbumPlugin()],
})
