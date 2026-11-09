import fs from 'fs';
import zlib from 'zlib';

const width = 1200;
const height = 630;

function crc32(buf) {
  let table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      if (c & 1) c = 0xedb88320 ^ (c >>> 1);
      else c = c >>> 1;
    }
    table[n] = c;
  }
  let crc = -1;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
  }
  return crc ^ -1;
}

function createChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'binary');
  const crc = Buffer.alloc(4);
  const toCrc = Buffer.concat([typeBuf, data]);
  crc.writeInt32BE(crc32(toCrc), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

const header = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(width, 0);
ihdr.writeUInt32BE(height, 4);
ihdr.writeUInt8(8, 8); // 8 bits per channel
ihdr.writeUInt8(2, 9); // Color type 2: RGB
ihdr.writeUInt8(0, 10); // compression
ihdr.writeUInt8(0, 11); // filter
ihdr.writeUInt8(0, 12); // no interlace

const ihdrChunk = createChunk('IHDR', ihdr);

// Create raster: 630 scanlines. Each scanline = 1 byte filter (0) + 1200 * 3 bytes (RGB)
// Light canvas #F7F7F7 (247, 247, 247) with an accent border #255DE0 (37, 93, 224)
const rowSize = 1 + width * 3;
const rawData = Buffer.alloc(rowSize * height);

for (let y = 0; y < height; y++) {
  const rowOffset = y * rowSize;
  rawData[rowOffset] = 0; // Filter: none
  for (let x = 0; x < width; x++) {
    const pxOffset = rowOffset + 1 + x * 3;
    // 16px accent border
    const isBorder = x < 16 || x >= width - 16 || y < 16 || y >= height - 16;
    if (isBorder) {
      rawData[pxOffset] = 37;      // R
      rawData[pxOffset + 1] = 93;   // G
      rawData[pxOffset + 2] = 224;  // B
    } else {
      rawData[pxOffset] = 247;
      rawData[pxOffset + 1] = 247;
      rawData[pxOffset + 2] = 247;
    }
  }
}

const compressed = zlib.deflateSync(rawData);
const idatChunk = createChunk('IDAT', compressed);
const iendChunk = createChunk('IEND', Buffer.alloc(0));

const finalPng = Buffer.concat([header, ihdrChunk, idatChunk, iendChunk]);
fs.writeFileSync('public/og-image.png', finalPng);
console.log(`Generated public/og-image.png: ${width}x${height}, ${finalPng.length} bytes`);
