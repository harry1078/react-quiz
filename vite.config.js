import react from "@vitejs/plugin-react";
import { defineConfig, transformWithOxc } from "vite";

const allowJsxInJs = () => ({
  name: "allow-jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    if (!id.includes("node_modules") && id.endsWith(".js")) {
      return await transformWithOxc(code, id, { lang: "jsx" });
    }
    return null;
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [allowJsxInJs(), react()],
});
