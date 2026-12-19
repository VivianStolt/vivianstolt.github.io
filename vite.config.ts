import react from '@vitejs/plugin-react'
import { markdownContent } from './build/markdownContent.ts'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
// base is '/' because vivianstolt.github.io is a user site served from the domain root.
// The build output (dist/) is a plain static folder, so it can move to S3/CloudFront later.
export default defineConfig({
  base: '/',
  plugins: [markdownContent(), react()],
  test: {
    environment: 'jsdom',
    // Let tests read tokens.css as text (the contrast test). Other CSS stays off in tests.
    css: { include: [/tokens\.css/] },
  },
})
