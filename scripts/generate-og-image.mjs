import sharp from 'sharp';

const INPUT = 'public/imagens-cortes/foto-corpo1.jpeg';
const OUTPUT = 'public/og-image.jpg';

const svgOverlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="rgba(0,0,0,0.62)" />
  <text x="600" y="300" font-family="Inter, Arial, sans-serif" font-size="156" font-weight="900" fill="#f5f1ea" text-anchor="middle" letter-spacing="14">ZEXT</text>
  <text x="600" y="380" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="300" fill="#c5a572" text-anchor="middle" letter-spacing="10">BARBEARIA · AMERICANA SP</text>
  <text x="600" y="430" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="300" fill="#f5f1ea" opacity="0.7" text-anchor="middle" letter-spacing="6">EULER CORTES</text>
</svg>
`);

await sharp(INPUT)
  .resize(1200, 630, { fit: 'cover', position: 'center' })
  .composite([{ input: svgOverlay, gravity: 'center' }])
  .jpeg({ quality: 88, progressive: true })
  .toFile(OUTPUT);

console.log(`✓ ${OUTPUT} generated (1200x630)`);
