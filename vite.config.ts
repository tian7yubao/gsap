// npm install -D @vitejs/plugin-react
// npm install -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler
// npm install -D @types/babel__core (for ts)
// npm install -D tailwindcss @tailwindcss/vite

import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
    plugins: [
        tailwindcss(),
        react(),
        babel({ presets: [ reactCompilerPreset() ] }),
    ],
    resolve: {
        alias: [
            {
                find: "@",
                replacement: fileURLToPath(new URL("./src", import.meta.url)),
            }
        ]
    }
})