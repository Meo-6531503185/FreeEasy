import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Type assertion avoids "Excessive stack depth" from duplicate Vite/Plugin types (project vs parent node_modules)
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }) as any,
    tailwindcss() as any,
  ],
})
