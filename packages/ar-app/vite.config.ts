import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig( {
    plugins: [react()],
    server: {
        https: true, // Required for camera access
        port: 3000
    },
    optimizeDeps: {
        exclude: ['mind-ar']
    }
} );
