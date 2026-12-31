const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const { DOMParser } = require('@xmldom/xmldom');

const svg = fs.readFileSync('public/og-image.svg', 'utf-8');

const canvas = createCanvas(1200, 630);
const ctx = canvas.getContext('2d');

// Use canvg to render SVG to canvas
const { render } = require('canvg');
const v = await render(canvas, svg);

const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('public/og-image.png', buffer);
console.log('Done!');
