import { defineConfig } from 'vitest/config'

// Un proyecto por paquete o app que tenga tests.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'engine',
          root: 'packages/engine',
          include: ['test/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        test: {
          name: 'data',
          root: 'packages/data',
          include: ['test/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        test: {
          name: 'web',
          root: 'apps/web',
          include: ['test/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        // Tests de pantalla: renderizan cada estado en un DOM simulado y revisan la accesibilidad con axe.
        test: {
          name: 'screen',
          root: 'apps/web',
          include: ['src/**/*.screen.test.tsx'],
          environment: 'jsdom',
          setupFiles: ['test/setup-screen.ts'],
        },
      },
    ],
  },
})
