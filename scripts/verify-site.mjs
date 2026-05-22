import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'index.html',
  'styles.css',
  'assets/xyzeee-tight-light.svg',
  'assets/dancing-feet-logo.png',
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
    ['hero headline', html.includes('Crafting modern apps, integrations, and digital experiences')],
    ['hero avoids repeated company name', !html.includes('Software consulting and product development from Xyxeee AB')],
    ['consulting copy remains in hero', html.includes('full-stack software consulting')],
    ['consulting section removed', !html.includes('id="consulting"')],
    ['consulting nav link removed', !html.includes('href="#consulting"')],
    ['dancing feet remains in hero content', html.includes('Dancing Feet')],
    ['portfolio section removed', !html.includes('id="portfolio"')],
    ['portfolio nav link removed', !html.includes('href="#portfolio"')],
    ['dancing feet logo used', html.includes('assets/dancing-feet-logo.png')],
    ['dancing feet logo linked', html.includes('href="https://dancingfeet.app/"')],
    ['dancing feet logo is monochrome', css.includes('filter: grayscale(1)')],
    ['dancing feet logo background is darker', css.includes('contrast(2.9)') && !css.includes('brightness(0.48)')],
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
