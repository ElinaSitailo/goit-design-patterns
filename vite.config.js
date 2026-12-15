import fs from 'node:fs';

export default {
  server: {
    open: true,
    port: 3000,
    hmr: {
      overlay: false
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  plugins: [
    {
      name: 'copy-resume-json',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'resume.json',
          source: fs.readFileSync('resume.json', 'utf-8')
        });
      }
    }
  ]
};