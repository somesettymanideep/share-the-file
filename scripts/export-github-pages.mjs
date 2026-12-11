import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

process.env.ROUTER_BASEPATH = '/share-the-file';

async function runFullBuildAndExport() {
  console.log('--- Step 1: Preparing clean environment for Vite / Nitro build ---');
  // Nitro scans root assets/ for CSS and root index.html as a template.
  // We temporarily remove them so TanStack Start builds authentic SSR handlers.
  if (fs.existsSync('assets')) {
    fs.rmSync('assets', { recursive: true, force: true });
    console.log('Cleaned root assets/');
  }
  let savedIndexHtml = null;
  if (fs.existsSync('index.html')) {
    savedIndexHtml = fs.readFileSync('index.html', 'utf-8');
    fs.unlinkSync('index.html');
    console.log('Temporarily removed root index.html');
  }

  console.log('--- Step 2: Running Vite build ---');
  execSync('node --max-old-space-size=2048 ./node_modules/vite/bin/vite.js build', {
    stdio: 'inherit',
    env: {
      ...process.env,
      ROUTER_BASEPATH: '/share-the-file',
      RAYON_NUM_THREADS: process.env.RAYON_NUM_THREADS || '1',
      UV_THREADPOOL_SIZE: process.env.UV_THREADPOOL_SIZE || '1',
    },
  });

  console.log('--- Step 3: Exporting GitHub Pages Static Site ---');

  // Copy built assets from .output/public/assets to root assets/
  const srcAssets = path.resolve('.output/public/assets');
  const dstAssets = path.resolve('assets');
  if (fs.existsSync(srcAssets)) {
    fs.mkdirSync(dstAssets, { recursive: true });
    fs.cpSync(srcAssets, dstAssets, { recursive: true });
    console.log('Copied .output/public/assets -> ./assets');
  }

  // Copy images, videos, favicon.svg
  if (fs.existsSync('public/images')) {
    fs.cpSync('public/images', 'images', { recursive: true });
    console.log('Copied public/images -> ./images');
  }

  // Optimize oversized images in ./assets and ./images when Python Pillow is available
  try {
    const pyScript = [
      'import os',
      'from PIL import Image, ImageOps',
      "for folder in ('assets', 'images'):",
      '    if not os.path.isdir(folder): continue',
      '    for dirpath, _, filenames in os.walk(folder):',
      '        for name in filenames:',
      '            p = os.path.join(dirpath, name)',
      '            ext = os.path.splitext(name)[1].lower()',
      "            if ext not in ('.jpg', '.jpeg', '.png', '.webp'): continue",
      '            orig = os.path.getsize(p)',
      '            if orig < 200 * 1024: continue',
      '            try:',
      '                os.chmod(p, 0o666)',
      '                with Image.open(p) as im:',
      '                    im = ImageOps.exif_transpose(im)',
      "                    max_dim = 2200 if 'floor' in name.lower() else 1800",
      '                    if max(im.size) > max_dim: im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)',
      "                    tmp = p + '.tmp'",
      "                    if ext in ('.jpg', '.jpeg'):",
      "                        if im.mode in ('RGBA', 'P', 'LA'): im = im.convert('RGB')",
      "                        im.save(tmp, format='JPEG', quality=82, optimize=True, progressive=True)",
      "                    elif ext == '.webp':",
      "                        im.save(tmp, format='WEBP', quality=82, method=4)",
      '                    else:',
      "                        if 'floor' in name.lower() or 'logo' in name.lower():",
      "                            im.save(tmp, format='PNG', optimize=True, compress_level=9)",
      '                        else:',
      "                            im.convert('RGBA').quantize(colors=256, method=Image.Quantize.FASTOCTREE).save(tmp, format='PNG', optimize=True, compress_level=9)",
      '                if os.path.getsize(tmp) < orig: os.replace(tmp, p)',
      '                else: os.remove(tmp)',
      '            except Exception:',
      "                if os.path.exists(p + '.tmp'): os.remove(p + '.tmp')",
    ].join('\n');
    execSync(`python -c ${JSON.stringify(pyScript)}`, { stdio: 'inherit' });
  } catch {
    console.log('Skipping Pillow image optimization (Python/Pillow unavailable)');
  }
  if (fs.existsSync('public/videos')) {
    fs.cpSync('public/videos', 'videos', { recursive: true });
    console.log('Copied public/videos -> ./videos');
  }
  if (fs.existsSync('public/fonts')) {
    fs.cpSync('public/fonts', 'fonts', { recursive: true });
    console.log('Copied public/fonts -> ./fonts');
  }
  if (fs.existsSync('public/favicon.svg')) {
    fs.copyFileSync('public/favicon.svg', 'favicon.svg');
    console.log('Copied public/favicon.svg -> ./favicon.svg');
  }
  // Ensure .nojekyll exists
  fs.writeFileSync('.nojekyll', '', 'utf-8');

  // Homepage & studio.html: public/studio.html
  let studioHtml = fs.readFileSync('public/studio.html', 'utf-8');
  if (!studioHtml.includes('<base href=')) {
    studioHtml = studioHtml.replace('<head>', '<head>\n  <base href="/share-the-file/">');
  }
  studioHtml = studioHtml
    .replaceAll('href="/about"', 'href="/share-the-file/about/"')
    .replaceAll('href="/about-copy"', 'href="/share-the-file/about-copy/"')
    .replaceAll('href="/careers"', 'href="/share-the-file/careers/"')
    .replaceAll('href="/contact"', 'href="/share-the-file/contact/"')
    .replaceAll('href="/projects"', 'href="/share-the-file/projects/architecture/"')
    .replaceAll('href="/projects/architecture"', 'href="/share-the-file/projects/architecture/"')
    .replaceAll('href="/projects/interior"', 'href="/share-the-file/projects/interior/"')
    .replaceAll('href="/projects/landscape"', 'href="/share-the-file/projects/landscape/"')
    .replaceAll('href="/projects/bim"', 'href="/share-the-file/projects/bim/"')
    .replaceAll('href="/studio.html', 'href="/share-the-file/studio.html')
    .replaceAll('"/images/', '"/share-the-file/images/')
    .replaceAll("'/images/", "'/share-the-file/images/")
    .replaceAll('src="images/', 'src="/share-the-file/images/')
    .replaceAll('"/videos/', '"/share-the-file/videos/')
    .replaceAll("'/videos/", "'/share-the-file/videos/")
    .replaceAll('poster="videos/', 'poster="/share-the-file/videos/')
    .replaceAll('src="videos/', 'src="/share-the-file/videos/')
    .replaceAll('url("fonts/', 'url("/share-the-file/fonts/')
    .replaceAll('["/projects/architecture"]', '["/share-the-file/projects/architecture/"]')
    .replaceAll('["/projects/interior"]', '["/share-the-file/projects/interior/"]')
    .replaceAll('["/projects/landscape"]', '["/share-the-file/projects/landscape/"]')
    .replaceAll('["/projects/bim"]', '["/share-the-file/projects/bim/"]')
    .replaceAll('href="/"', 'href="/share-the-file/"');

  fs.writeFileSync('index.html', studioHtml, 'utf-8');
  fs.writeFileSync('studio.html', studioHtml, 'utf-8');
  console.log('Generated index.html & studio.html (Homepage)');

  // Render SSR routes using .output/server/index.mjs
  const server = await import('../.output/server/index.mjs');
  const env = { ASSETS: { fetch: async () => new Response('not found', { status: 404 }) } };
  const context = { waitUntil: () => {} };

  const projectSlugs = [
    'rega-prime',
    'sarika-estate',
    'mantralayam',
    'krishna-sindhura-hospital',
    'gangadhar-estate',
    'kishore-jain-kms-infra',
    'sravya-residence',
    'mallikarjun-reddy-residence',
    'chandramouli-architecture',
    'matysa-villa-architecture',
    'evergreen-nunna',
    'usha-guru',
    'avani-architecture',
    'naksthravnam',
    'laiton-crafts',
    'mallikarjun-reddy-landscape',
    'matysa-villa-landscape',
    'evergreen-nunna-landscape',
    'avani',
    'chandramouli',
    'kishore-jain-duplex',
    'mallikarjun-reddy-interior',
    'matysa-villa',
    'srinidhi-weekend-homes',
    'manjunath-interiors',
    'pavani-residence',
    'sweet-stories',
    'kanakadurga-enterprises',
  ];

  const routes = [
    { route: '/about', outDir: 'about' },
    { route: '/about-copy', outDir: 'about-copy' },
    { route: '/careers', outDir: 'careers' },
    { route: '/contact', outDir: 'contact' },
    { route: '/admin', outDir: 'admin' },
    { route: '/admin/login', outDir: 'admin/login' },
    { route: '/admin/signup', outDir: 'admin/signup' },
    { route: '/reset-password', outDir: 'reset-password' },
    { route: '/projects/architecture', outDir: 'projects/architecture' },
    { route: '/projects/interior', outDir: 'projects/interior' },
    { route: '/projects/landscape', outDir: 'projects/landscape' },
    { route: '/projects/bim', outDir: 'projects/bim' },
    { route: '/projects/bim-copy', outDir: 'projects/bim-copy' },
    ...projectSlugs.map((slug) => ({
      route: `/projects/${slug}`,
      outDir: `projects/${slug}`,
    })),
  ];

  for (const { route, outDir } of routes) {
    let res = await server.default.fetch(new Request('http://localhost/share-the-file' + route), env, context);
    if (res.status === 307 || res.status === 404) {
      res = await server.default.fetch(new Request('http://localhost' + route), env, context);
    }
    let html = await res.text();

    if (!html.includes('<base href=')) {
      html = html.replace('<head>', '<head>\n    <base href="/share-the-file/">');
    }

    html = html
      .replaceAll('"/assets/', '"/share-the-file/assets/')
      .replaceAll("'/assets/", "'/share-the-file/assets/")
      .replaceAll('"/images/', '"/share-the-file/images/')
      .replaceAll("'/images/", "'/share-the-file/images/")
      .replaceAll('"/videos/', '"/share-the-file/videos/')
      .replaceAll("'/videos/", "'/share-the-file/videos/")
      .replaceAll('"/favicon.svg"', '"/share-the-file/favicon.svg"')
      .replaceAll('href="/studio.html', 'href="/share-the-file/studio.html')
      .replaceAll('href="/about-copy"', 'href="/share-the-file/about-copy/"')
      .replaceAll('href="/about"', 'href="/share-the-file/about/"')
      .replaceAll('href="/careers"', 'href="/share-the-file/careers/"')
      .replaceAll('href="/contact"', 'href="/share-the-file/contact/"')
      .replaceAll('href="/admin/login"', 'href="/share-the-file/admin/login/"')
      .replaceAll('href="/admin/signup"', 'href="/share-the-file/admin/signup/"')
      .replaceAll('href="/admin"', 'href="/share-the-file/admin/"')
      .replaceAll('href="/reset-password"', 'href="/share-the-file/reset-password/"')
      .replaceAll('href="/projects/architecture"', 'href="/share-the-file/projects/architecture/"')
      .replaceAll('href="/projects/interior"', 'href="/share-the-file/projects/interior/"')
      .replaceAll('href="/projects/landscape"', 'href="/share-the-file/projects/landscape/"')
      .replaceAll('href="/projects/bim"', 'href="/share-the-file/projects/bim/"')
      .replaceAll('href="/projects/bim-copy"', 'href="/share-the-file/projects/bim-copy/"')
      .replaceAll('href="/"', 'href="/share-the-file/"');

    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    console.log(`Generated ${outDir}/index.html (${html.length} bytes, status ${res.status})`);
  }

  // projects/index.html redirects to /share-the-file/projects/architecture/
  const projectsIndexHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base href="/share-the-file/" />
    <title>Projects — SEA</title>
    <meta http-equiv="refresh" content="0; url=/share-the-file/projects/architecture/" />
    <script>
      window.location.replace("/share-the-file/projects/architecture/" + window.location.search + window.location.hash);
    </script>
  </head>
  <body>
    <p>Redirecting to <a href="/share-the-file/projects/architecture/">Projects — SEA</a>...</p>
  </body>
</html>`;
  fs.mkdirSync('projects', { recursive: true });
  fs.writeFileSync('projects/index.html', projectsIndexHtml, 'utf-8');
  console.log('Generated projects/index.html');

  // 404.html
  const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base href="/share-the-file/" />
    <title>Studio for Eclectic Architecture</title>
    <script>
      (function() {
        var base = "/share-the-file";
        var pathname = window.location.pathname;
        if (pathname.indexOf(base) === 0) {
          pathname = pathname.substring(base.length);
        }
        if (!pathname || pathname === "/" || pathname === "/index.html") {
          window.location.replace(base + "/");
          return;
        }
        var validRoutes = [
          "/about",
          "/about-copy",
          "/careers",
          "/contact",
          "/admin",
          "/admin/login",
          "/admin/signup",
          "/reset-password",
          "/projects",
          "/projects/architecture",
          "/projects/interior",
          "/projects/landscape",
          "/projects/bim",
          "/projects/bim-copy",
          "/projects/rega-prime",
          "/projects/sarika-estate",
          "/projects/mantralayam",
          "/projects/krishna-sindhura-hospital",
          "/projects/gangadhar-estate",
          "/projects/kishore-jain-kms-infra",
          "/projects/sravya-residence",
          "/projects/mallikarjun-reddy-residence",
          "/projects/chandramouli-architecture",
          "/projects/matysa-villa-architecture",
          "/projects/evergreen-nunna",
          "/projects/usha-guru",
          "/projects/avani-architecture",
          "/projects/naksthravnam",
          "/projects/laiton-crafts",
          "/projects/mallikarjun-reddy-landscape",
          "/projects/matysa-villa-landscape",
          "/projects/evergreen-nunna-landscape",
          "/projects/avani",
          "/projects/chandramouli",
          "/projects/kishore-jain-duplex",
          "/projects/mallikarjun-reddy-interior",
          "/projects/matysa-villa",
          "/projects/srinidhi-weekend-homes",
          "/projects/manjunath-interiors",
          "/projects/pavani-residence",
          "/projects/sweet-stories",
          "/projects/kanakadurga-enterprises"
        ];
        for (var i = 0; i < validRoutes.length; i++) {
          if (pathname === validRoutes[i]) {
            window.location.replace(base + validRoutes[i] + "/" + window.location.search + window.location.hash);
            return;
          }
        }
        window.location.replace(base + "/");
      })();
    </script>
  </head>
  <body>
    <p>Redirecting to <a href="/share-the-file/">Studio for Eclectic Architecture</a>...</p>
  </body>
</html>`;
  fs.writeFileSync('404.html', notFoundHtml, 'utf-8');
  console.log('Updated 404.html (GitHub-only routing, zero lovable references)');
}

runFullBuildAndExport().catch(console.error);
