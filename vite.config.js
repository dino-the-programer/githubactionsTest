import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Add this line with your exact GitHub repository name:
  base: "/githubactionsTest/",
});
