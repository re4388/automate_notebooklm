import { defineConfig } from "plasmo"

export default defineConfig({
  build: {
    // Add Node.js polyfills for browser compatibility
    alias: {
      "dns": false,
      "net": false,
      "tls": false,
      "fs": false,
      "path": false,
      "os": false,
      "crypto": false,
      "stream": false,
      "util": false,
      "url": false,
      "querystring": false,
      "http": false,
      "https": false,
      "zlib": false
    }
  }
})