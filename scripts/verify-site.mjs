import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'index.html',
  'styles.css',
  'assets/xyzeee-tight-light.svg',
  'assets/dancing-feet-logo.png',
  'assets/dancing-feet-logo.webp',
];

const failures = [];

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    failures.push(`Missing ${file}`);
  }
}

if (failures.length === 0) {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  const css = readFileSync(join(root, 'styles.css'), 'utf8');
  const xyzeeeLogo = readFileSync(join(root, 'assets/xyzeee-tight-light.svg'), 'utf8');

  const checks = [
    ['company name', html.includes('Xyxeee AB')],
    ['seo title', html.includes('<title>Xyxeee AB | Full-stack software consulting</title>')],
    ['canonical url', html.includes('<link rel="canonical" href="https://xyzeee.io/">')],
    ['favicon configured', html.includes('<link rel="icon" href="assets/xyzeee-tight-light.svg" type="image/svg+xml">')],
    ['open graph title', html.includes('<meta property="og:title" content="Xyxeee AB | Full-stack software consulting">')],
    ['open graph url', html.includes('<meta property="og:url" content="https://xyzeee.io/">')],
    ['open graph image', html.includes('<meta property="og:image" content="https://xyzeee.io/assets/dancing-feet-logo.png">')],
    ['twitter card configured', html.includes('<meta name="twitter:card" content="summary_large_image">')],
    ['organization structured data', html.includes('"@type": "Organization"') && html.includes('"url": "https://xyzeee.io/"') && html.includes('"telephone": "+46739657247"')],
    ['hero headline', html.includes('Crafting modern apps, integrations, and digital experiences')],
    ['hero pretitle avoids legal suffix', html.includes('Apps &amp; consulting')],
    ['hero avoids repeated company name', !html.includes('Software consulting and product development from Xyxeee AB')],
    ['hero paragraph avoids legal suffix', !html.includes('Xyxeee AB provides full-stack software consulting')],
    ['consulting copy remains in hero', html.includes('full-stack software consulting')],
    ['consulting section removed', !html.includes('id="consulting"')],
    ['consulting nav link removed', !html.includes('href="#consulting"')],
    ['dancing feet remains in hero content', html.includes('Dancing Feet')],
    ['portfolio section removed', !html.includes('id="portfolio"')],
    ['portfolio nav link removed', !html.includes('href="#portfolio"')],
    ['dancing feet logo used', html.includes('assets/dancing-feet-logo.png')],
    ['optimized webp image used', html.includes('assets/dancing-feet-logo.webp')],
    ['dancing feet logo linked', html.includes('href="https://dancingfeet.app/"')],
    ['dancing feet logo is monochrome', css.includes('filter: grayscale(1)')],
    ['dancing feet logo background is darker', css.includes('contrast(2.9)') && !css.includes('brightness(0.48)')],
    ['dancing feet logo has slight rounded corners', css.includes('border-radius: 10px;')],
    ['dancing feet logo corners are clipped', css.includes('overflow: hidden;') && css.includes('.hero-logo-link picture')],
    ['mailto button target', html.includes('href="mailto:xyzeee.code@gmail.com"')],
    ['email is visible text', html.replace(/href="mailto:xyzeee\.code@gmail\.com"/g, '').includes('xyzeee.code@gmail.com')],
    ['phone is visible text', html.includes('>+46739657247</a>')],
    ['phone link target', html.includes('href="tel:+46739657247"')],
    ['org number visible', html.includes('559575-1040')],
    ['logo asset referenced', html.includes('assets/xyzeee-tight-light.svg')],
    ['header logo uses gradient colors', xyzeeeLogo.includes('linearGradient') && xyzeeeLogo.includes('url(#grad)')],
    ['header logo has stable height', css.includes('height: 24px;')],
    ['header is transparent', css.includes('background: transparent;') && css.includes('border-bottom: 0;')],
    ['hero content vertically centered', css.includes('align-items: center;') && !css.includes('align-items: end;')],
    ['responsive styles', css.includes('@media (max-width: 760px)')],
    ['dark visual background', css.includes('--night')],
    ['no light body background', !css.includes('background: var(--paper);')],
    ['service card css removed', !css.includes('.service-card') && !css.includes('.service-grid')],
    ['contact section is darkest background', css.includes('.contact-section {\n  display: grid;\n  grid-template-columns: minmax(0, 0.7fr) minmax(320px, 1fr);\n  gap: 28px;\n  align-items: start;\n  background: var(--night);')],
  ];

  for (const [name, passed] of checks) {
    if (!passed) {
      failures.push(`Failed ${name}`);
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('Static site checks passed');
