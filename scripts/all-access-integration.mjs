// Copies Ship-It 500 All Access interview videos into the build on their release day, and not before.
// Videos live in media/all-access/<id>.mp4 (+ <id>.jpg poster), outside public/, so an unreleased
// video never gets a public URL. Release dates are in INTERVIEWS in src/data/shipit.ts.
// The deploy workflow rebuilds every afternoon, so each one appears on its day without a new commit.
import { copyFile, mkdir, readFile, access, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const today = () => process.env.SHIPIT_TODAY || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());

export default function allAccess() {
  let root;
  const released = async () => {
    const src = await readFile(new URL('src/data/shipit.ts', root), 'utf8');
    const all = [...src.matchAll(/\{ id: '([a-z0-9]+)', date: '(\d{4}-\d{2}-\d{2})'/g)].map(([, id, date]) => ({ id, date }));
    const t = today();
    return all.filter((b) => b.date <= t);
  };
  const copyTo = async (dir) => {
    const out = new URL('ship-it-500/video/all-access/', dir);
    await mkdir(out, { recursive: true });
    for (const { id } of await released()) {
      // the video, its poster, and anything else that would give the episode away (<id>-props.png, <id>-closet-duck.png, ...)
      const extras = (await readdir(new URL('media/all-access/', root))).filter((n) => n.startsWith(`${id}-`));
      for (const name of [`${id}.mp4`, `${id}.jpg`, ...extras]) {
        const from = new URL(`media/all-access/${name}`, root);
        try { await access(from); } catch { continue; }
        await copyFile(from, new URL(name, out));
      }
    }
  };
  return {
    name: 'shipit-all-access',
    hooks: {
      'astro:config:done': ({ config }) => { root = config.root; },
      'astro:server:setup': async ({ server }) => {
        // Dev server: serve released videos straight from media/all-access/.
        const ok = new Set((await released()).map((b) => b.id));
        server.middlewares.use(async (req, res, next) => {
          const m = req.url?.match(/^\/ship-it-500\/video\/all-access\/([a-z0-9]+)(?:-[a-z0-9-]+)?\.(mp4|jpg|png)$/);
          if (!m || !ok.has(m[1])) return next();
          try {
            const body = await readFile(new URL(`media/all-access/${req.url.split('/').pop()}`, root));
            res.setHeader('Content-Type', m[2] === 'mp4' ? 'video/mp4' : m[2] === 'png' ? 'image/png' : 'image/jpeg');
            res.end(body);
          } catch { next(); }
        });
      },
      'astro:build:done': async ({ dir }) => { await copyTo(dir); },
    },
  };
}
