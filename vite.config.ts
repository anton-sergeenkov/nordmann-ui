import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Сборка в режиме библиотеки: npm run build → папка dist
  build: {
    lib: {
      // Публичный API пакета → dist/index.js ("nordmann-ui")
      entry: "src/index.ts",
      formats: ["es"], // только ES-модули (import/export)
      fileName: "index",
    },
    cssCodeSplit: false, // весь CSS пакета собирается в один файл
    // Без минификации: код пакета минифицирует сборка приложения
    minify: false,
    rollupOptions: {
      // Эти пакеты не попадают в бандл — они возьмутся из node_modules приложения.
      // Регулярки покрывают и подпути: react/jsx-runtime и т.п.
      // У Mantine внешние только JS-модули: CSS из @mantine/core/styles/*
      // собирается в dist/styles.css (см. src/styles/mantine.css)
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@mantine\/(core|hooks)$/,
        /^@phosphor-icons\/react($|\/)/,
        "classnames",
        "uqr",
      ],
      output: {
        // Компоненты пакета клиентские (Mantine, контекст), поэтому dist/index.js
        // помечается директивой React "use client" — тогда его можно импортировать
        // в серверных компонентах. Обычным React-приложениям она не мешает
        banner: '"use client";',
        // Единственный CSS-файл называем styles.css → dist/styles.css
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css"))
            return "styles.css"
          return "assets/[name]-[hash][extname]"
        },
      },
    },
  },
})
