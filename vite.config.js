import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/singer-portfolio/", // ← must match your GitHub repo name exactly
});
