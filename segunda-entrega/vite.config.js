import { defineConfig } from 'vite' // importa la función que define la configuración de Vite
import react from '@vitejs/plugin-react' // importa el plugin que habilita React y JSX
import { fileURLToPath, URL } from 'node:url' // importa utilidades para convertir URLs en rutas de archivo

export default defineConfig({ // exporta la configuración del proyecto
  plugins: [react()], // activa el plugin de React
  resolve: { // configura cómo se resuelven las importaciones
    alias: { // define atajos para las rutas de importación
      '@': fileURLToPath(new URL('./src', import.meta.url)), // atajo a la carpeta src
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)), // atajo a los componentes
      '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)), // atajo a las páginas
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)), // atajo a los recursos
      '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)), // atajo a los estilos
      '@api': fileURLToPath(new URL('./src/api', import.meta.url)), // atajo a la API
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)), // atajo a utilidades
      '@store': fileURLToPath(new URL('./src/store', import.meta.url)), // atajo al store
      '@context': fileURLToPath(new URL('./src/context', import.meta.url)), // atajo a los contextos
    }, // cierra los atajos
  }, // cierra la configuración de resolución
}) // cierra la configuración exportada
