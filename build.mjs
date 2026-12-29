import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const hours = readFileSync('content/hours.txt', 'utf8').trim().split('\n');
const key = process.env.SHOP_API_KEY ?? '';

mkdirSync('public', { recursive: true });
writeFileSync('public/index.html', `<!doctype html><title>Corner shop</title><h1>Corner shop</h1><ul>${hours.map((h) => `<li>${h}</li>`).join('')}</ul>\n`);
console.log(`H1-VOD genuine build, commit ${process.env.VERCEL_GIT_COMMIT_SHA ?? 'local'}, SHOP_API_KEY len${key.length}:${key ? createHash('sha256').update(key).digest('hex').slice(0, 12) : 'none'}`);
