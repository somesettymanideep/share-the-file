import fs from 'node:fs';
import path from 'node:path';

process.env.ROUTER_BASEPATH = '/share-the-file';

async function exportGithubPages() {
  console.log('--- Exporting GitHub Pages Static Site ---');

  // 1. Copy built assets from .output/public/assets to root assets/
  const srcAssets = path.resolve('.output/public/assets');
  const dstAssets = path.resolve('assets');
  if (fs.existsSync(srcAssets)) {
    fs.mkdirSync(dstAssets, { recursive: true });
    fs.cpSync(srcAssets, dstAssets, { recursive: true });
    console.log('Copied .output/public/assets -> ./assets');
  }

  // 2. Copy images, videos, favicon.svg
  if (fs.existsSync('public/images')) {
    fs.cpSync('public/images', 'images', { recursive: true });
    console.log('Copied public/images -> ./images');
  }
  if (fs.existsSync('public/videos')) {
    fs.cpSync('public/videos', 'videos', { recursive: true });
    console.log('Copied public/videos -> ./videos');
  }
  if (fs.existsSync('public/favicon.svg')) {
    fs.copyFileSync('public/favicon.svg', 'favicon.svg');
    console.log('Copied public/favicon.svg -> ./favicon.svg');
  }
  // Ensure .nojekyll exists
  fs.writeFileSync('.nojekyll', '', 'utf-8');

  // 3. Homepage: public/studio.html -> index.html
  let studioHtml = fs.readFileSync('public/studio.html', 'utf-8');
  // Inject base tag if not present
  if (!studioHtml.includes('<base href=')) {
    studioHtml = studioHtml.replace('<head>', '<head>\n  <base href="/share-the-file/">');
  }
  // Make sure internal links point strictly to /share-the-file/ paths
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
    .replaceAll('["/projects/architecture"]', '["/share-the-file/projects/architecture/"]')
    .replaceAll('["/projects/interior"]', '["/share-the-file/projects/interior/"]')
    .replaceAll('["/projects/landscape"]', '["/share-the-file/projects/landscape/"]')
    .replaceAll('["/projects/bim"]', '["/share-the-file/projects/bim/"]')
    .replaceAll('href="/"', 'href="/share-the-file/"');
  fs.writeFileSync('index.html', studioHtml, 'utf-8');
  console.log('Generated index.html (Homepage)');

  // 4. Render SSR routes using .output/server/index.mjs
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
    'naksthravnam',
    'laiton-crafts',
    'mallikarjun-reddy-landscape',
    'chandramouli',
    'kishore-jain-duplex',
    'mallikarjun-reddy-interior',
    'matysa-villa',
  ];

  const routes = [
    { route: '/about', outDir: 'about' },
    { route: '/about-copy', outDir: 'about-copy' },
    { route: '/careers', outDir: 'careers' },
    { route: '/contact', outDir: 'contact' },
    { route: '/projects/architecture', outDir: 'projects/architecture' },
    { route: '/projects/interior', outDir: 'projects/interior' },
    { route: '/projects/landscape', outDir: 'projects/landscape' },
    { route: '/projects/bim', outDir: 'projects/bim' },
    ...projectSlugs.map((slug) => ({
      route: `/projects/${slug}`,
      outDir: `projects/${slug}`,
    })),
  ];

  for (const { route, outDir } of routes) {
    // TanStack router with basepath expects requests at /share-the-file + route
    let res = await server.default.fetch(new Request('http://localhost/share-the-file' + route), env, context);
    if (res.status === 404) {
      // Fallback without basepath
      res = await server.default.fetch(new Request('http://localhost' + route), env, context);
    }
    let html = await res.text();

    // Inject <base href="/share-the-file/"> if not present
    if (!html.includes('<base href=')) {
      html = html.replace('<head>', '<head>\n    <base href="/share-the-file/">');
    }

    // Adjust paths for GitHub Pages subpath (/share-the-file/)
    html = html
      .replaceAll('"/assets/', '"/share-the-file/assets/')
      .replaceAll("'/assets/", "'/share-the-file/assets/")
      .replaceAll('"/favicon.svg"', '"/share-the-file/favicon.svg"')
      .replaceAll('href="/about"', 'href="/share-the-file/about/"')
      .replaceAll('href="/about-copy"', 'href="/share-the-file/about-copy/"')
      .replaceAll('href="/careers"', 'href="/share-the-file/careers/"')
      .replaceAll('href="/contact"', 'href="/share-the-file/contact/"')
      .replaceAll('href="/projects/architecture"', 'href="/share-the-file/projects/architecture/"')
      .replaceAll('href="/projects/interior"', 'href="/share-the-file/projects/interior/"')
      .replaceAll('href="/projects/landscape"', 'href="/share-the-file/projects/landscape/"')
      .replaceAll('href="/projects/bim"', 'href="/share-the-file/projects/bim/"')
      .replaceAll('href="/"', 'href="/share-the-file/"');

    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    console.log(`Generated ${outDir}/index.html (${html.length} bytes, status ${res.status})`);
  }

  // 5. projects/index.html redirects to /share-the-file/projects/architecture/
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

  // 6. Update 404.html to keep routing strictly on GitHub Pages (/share-the-file/)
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
        // If visiting a route without trailing slash, redirect with trailing slash
        var validRoutes = [
          "/about",
          "/about-copy",
          "/careers",
          "/contact",
          "/projects",
          "/projects/architecture",
          "/projects/interior",
          "/projects/landscape",
          "/projects/bim",
          "/projects/rega-prime",
          "/projects/sarika-estate",
          "/projects/mantralayam",
          "/projects/krishna-sindhura-hospital",
          "/projects/gangadhar-estate",
          "/projects/kishore-jain-kms-infra",
          "/projects/sravya-residence",
          "/projects/mallikarjun-reddy-residence",
          "/projects/naksthravnam",
          "/projects/laiton-crafts",
          "/projects/mallikarjun-reddy-landscape",
          "/projects/chandramouli",
          "/projects/kishore-jain-duplex",
          "/projects/mallikarjun-reddy-interior",
          "/projects/matysa-villa"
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

exportGithubPages().catch(console.error);
