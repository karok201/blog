import sharp from 'sharp';

const W = 1200;
const H = 630;

const base = await sharp('src/assets/homepage/stadium.webp')
  .resize(W, H, { fit: 'cover', position: 'attention' })
  .toBuffer();

const overlay = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0.15"/>
      <stop offset="0.55" stop-color="#000" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="s" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0.55"/>
      <stop offset="0.7" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#s)"/>
  <text x="64" y="72" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff">babich.</text>
  <text x="64" y="452" font-family="DejaVu Sans, Arial, sans-serif" font-size="86" font-weight="700" letter-spacing="-3" fill="#ffffff">Никита</text>
  <text x="64" y="542" font-family="DejaVu Sans, Arial, sans-serif" font-size="86" font-weight="700" letter-spacing="-3" fill="#ffffff">Бабиченко</text>
  <text x="66" y="592" font-family="DejaVu Sans, Arial, sans-serif" font-size="26" font-weight="400" fill="#ffffff" fill-opacity="0.82">Разработчик · хакатоны · ИИ</text>
</svg>`;

await sharp(base)
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile('public/og-default.jpg');

const meta = await sharp('public/og-default.jpg').metadata();
console.log('og-default.jpg', meta.width, meta.height, meta.format);
