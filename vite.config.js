// Vite ki setting file. React plugin lagata hai aur frontend ko port 5173 par chalata hai.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
