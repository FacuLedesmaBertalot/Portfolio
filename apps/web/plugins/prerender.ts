import { fileURLToPath, URL } from 'node:url';
import { runnerImport, type AliasOptions, type Plugin } from 'vite';

interface SiteModule {
  siteFiles: (template: string) => { fileName: string; source: string }[];
}

const entry = fileURLToPath(new URL('../src/lib/seo/siteFiles.ts', import.meta.url));

export function prerender(alias: AliasOptions): Plugin {
  return {
    name: 'portfolio:prerender',
    apply: 'build',
    enforce: 'post',
    async generateBundle(_options, bundle) {
      const index = Object.values(bundle).find((item) => item.fileName === 'index.html');
      if (index?.type !== 'asset' || typeof index.source !== 'string') {
        this.error('El build no generó index.html');
      }
      const { module } = await runnerImport<SiteModule>(entry, {
        configFile: false,
        logLevel: 'error',
        resolve: { alias },
      });
      for (const file of module.siteFiles(index.source)) {
        if (file.fileName === 'index.html') index.source = file.source;
        else this.emitFile({ type: 'asset', ...file });
      }
    },
  };
}
