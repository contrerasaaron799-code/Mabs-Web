import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const VIRTUAL_ID = 'virtual:mabs-assets';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;
const ASSETS_DIR = join(process.cwd(), 'public', 'assets');

function listAssetFiles(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = join(folder, entry.name);
    return entry.isDirectory()
      ? listAssetFiles(full)
      : [relative(ASSETS_DIR, full).replace(/\\/g, '/')];
  });
}

/** Expone los archivos reales de public/assets para preferir fotos .jpeg/.jpg/.png/.webp sobre los SVG placeholder. */
function assetManifest(): Plugin {
  return {
    name: 'mabs-asset-manifest',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id !== RESOLVED_ID) return;
      return `export const ASSET_FILES = ${JSON.stringify(listAssetFiles(ASSETS_DIR))};`;
    },
    configureServer(server) {
      const refresh = (file: string) => {
        if (!file.startsWith(ASSETS_DIR)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
    handleHotUpdate({ file }) {
      if (file.startsWith(ASSETS_DIR)) {
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), assetManifest()],
  base: './',
});
