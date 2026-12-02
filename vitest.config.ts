import { defineConfig } from 'vitest/config'

// Un proyecto por paquete o app que tenga tests. El motor y los datos se agregan cuando tengan comportamiento que probar.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'web',
          root: 'apps/web',
          include: ['test/**/*.test.ts'],
          environment: 'node',
        },
      },
    ],
  },
})
