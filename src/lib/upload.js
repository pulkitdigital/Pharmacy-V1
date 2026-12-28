import { cloudinary, LIVE } from '../data/config.js';

async function shrink(file, size) {
  const bmp = await createImageBitmap(file).catch(() => { throw new Error('This photo could not be opened. Use a JPG, PNG or WebP file.'); });
  const k = Math.min(1, size / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return c;
}
/** Resizes in the browser first, so a 6 MB phone photo uploads as a few hundred KB. */
export async function uploadImage(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error('Use a JPG, PNG or WebP photo.');
  const png = file.type === 'image/png';
  if (!cloudinary.cloud || !cloudinary.preset) {
    if (LIVE) throw new Error('Photo upload is not set up. Add the Cloudinary values to .env.local.');
    return (await shrink(file, 900)).toDataURL(png ? 'image/png' : 'image/jpeg', 0.8);
  }
  const canvas = await shrink(file, 1920);
  const blob = await new Promise((r) => canvas.toBlob(r, png ? 'image/png' : 'image/jpeg', 0.85));
  const form = new FormData();
  form.append('file', blob); form.append('upload_preset', cloudinary.preset);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudinary.cloud}/image/upload`, { method: 'POST', body: form });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error?.message || 'Upload failed. Try again.');
  return j.secure_url;
}
