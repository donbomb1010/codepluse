import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';

function localApiPlugin(): Plugin {
  return {
    name: 'local-vercel-api-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/admin-auth') && !req.url?.startsWith('/api/execute')) {
          next();
          return;
        }

        const modPath = req.url.startsWith('/api/admin-auth')
          ? './api/admin-auth.ts'
          : './api/execute.ts';
        const mod = await server.ssrLoadModule(modPath);
        const handler = mod.default as (
          req: { method?: string; headers: Record<string, string | string[] | undefined>; body?: unknown },
          res: { status: (code: number) => { json: (payload: unknown) => void }; json: (payload: unknown) => void }
        ) => Promise<void> | void;

        const chunks: Buffer[] = [];
        req.on('data', (chunk: Buffer) => chunks.push(chunk));
        req.on('end', async () => {
          let parsedBody: Record<string, unknown> = {};
          const raw = Buffer.concat(chunks).toString('utf8');
          if (raw) {
            try {
              parsedBody = JSON.parse(raw) as Record<string, unknown>;
            } catch {
              parsedBody = {};
            }
          }

          let statusCode = 200;
          const resAdapter = {
            status(code: number) {
              statusCode = code;
              return resAdapter;
            },
            json(payload: unknown) {
              res.statusCode = statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            }
          };

          const reqAdapter = {
            method: req.method,
            body: parsedBody,
            headers: req.headers
          };

          await handler(reqAdapter, resAdapter);
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()]
});
